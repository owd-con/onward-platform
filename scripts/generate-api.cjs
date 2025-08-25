const fs = require("fs");
const path = require("path");

// ---------------------- Ambil argumen ----------------------
const args = process.argv.slice(2);
if (!args[0] || !args[1] || !args[2]) {
  console.error(
    "Usage: node generate-service.js <ServiceName> <HTTP_METHOD> <apiPath> [with-slice]"
  );
  process.exit(1);
}

const toPascalCase = (str) =>
  str
    .split(/[/_\-\s]/)
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("");

const serviceName = args[0];
const httpMethod = args[1].toUpperCase();
const apiPath = args[2];
const withSlice = args[3] === "with-slice";

const pascalService = toPascalCase(serviceName);
const pascalPath = toPascalCase(
  apiPath.replace(/^\/+/g, "").replace(/:([a-zA-Z_]+)/g, "")
);

const serviceFolder = path.join("src/services", serviceName);
const reducerFile = path.join("src/services/reducer.tsx");
const storeFile = path.join("src/services/store.tsx");

// ---------------------- Buat folder service jika belum ada ----------------------
if (!fs.existsSync(serviceFolder))
  fs.mkdirSync(serviceFolder, { recursive: true });

// ---------------------- Tentukan nama endpoint ----------------------
let endpointName = "";
switch (httpMethod) {
  case "GET":
    endpointName = `get${pascalPath}`;
    break;
  case "POST":
    endpointName = `create${pascalPath}`;
    break;
  case "PUT":
    endpointName = `update${pascalPath}`;
    break;
  case "PATCH":
    endpointName = `patch${pascalPath}`;
    break;
  case "DELETE":
    endpointName = `remove${pascalPath}`;
    break;
  default:
    console.error("HTTP_METHOD must be one of GET, POST, PUT, PATCH, DELETE");
    process.exit(1);
}
// ---------------------- Buat/update api.tsx ----------------------
const apiFile = path.join(serviceFolder, "api.tsx");

function buildEndpointSnippet(endpointName, httpMethod, apiPath) {
  const hasParams = apiPath.includes(":");

  if (httpMethod === "GET") {
    return `   ${endpointName}: builder.query({
      query: (params) => ({
        url: \`${apiPath.replace(/:([a-zA-Z_]+)/g, "${params.$1}")}\`,
        method: 'GET',
        params
      })
    }),`;
  } else {
    if (hasParams) {
      return `   ${endpointName}: builder.mutation({
        query: ({ ${apiPath
          .match(/:([a-zA-Z_]+)/g)
          .map((p) => p.slice(1))
          .join(", ")}, payload }) => ({
          url: \`${apiPath.replace(/:([a-zA-Z_]+)/g, "${$1}")}\`,
          method: '${httpMethod}',
          body: payload
        })
      }),`;
    } else {
      return `   ${endpointName}: builder.mutation({
        query: (payload) => ({
          url: '${apiPath}',
          method: '${httpMethod}',
          body: payload
        })
      }),`;
    }
  }
}

// ---------------------- slice.tsx (opsional) ----------------------
if (withSlice) {
  const sliceContent = `import { createSlice } from '@reduxjs/toolkit';

interface ${serviceName}State { value: number; }

const defineInitialState = (): ${serviceName}State => ({ value: 0 });

export const ${serviceName}Slice = createSlice({
  name: '${serviceName}',
  initialState: defineInitialState(),
  reducers: {
    setValue: (state, action) => { state.value = action.payload; },
  },
});

export const { setValue } = ${serviceName}Slice.actions;
export const ${serviceName}Reducer = ${serviceName}Slice.reducer;
`;

  fs.writeFileSync(path.join(serviceFolder, "slice.tsx"), sliceContent);
}

let endpointSnippet = buildEndpointSnippet(endpointName, httpMethod, apiPath);

if (!fs.existsSync(apiFile)) {
  const baseApiTemplate = `import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const ${serviceName}Api = createApi({
  reducerPath: '${serviceName}Api',
  baseQuery,
  endpoints: (builder) => ({
${endpointSnippet}
  }),
});

// export hooks RTK Query
export const { ${
    httpMethod === "GET"
      ? `useLazy${toPascalCase(endpointName)}Query`
      : `use${toPascalCase(endpointName)}Mutation`
  } } = ${serviceName}Api;
`;
  fs.writeFileSync(apiFile, baseApiTemplate, "utf8");
} else {
  let existingApi = fs.readFileSync(apiFile, "utf8");

  // cek endpoint udah ada
  if (!existingApi.includes(`${endpointName}:`)) {
    // append endpoint baru tepat sebelum "})"
    existingApi = existingApi.replace(
      /(\}\s*\)\s*,?\s*\n?\s*\}\s*\)\s*;)/, // cari pattern penutup endpoints
      `${endpointSnippet}\n$1`
    );
  }

  // rebuild export hooks
  const endpointMatches = [
    ...existingApi.matchAll(/^\s*(\w+): builder\.(query|mutation)/gm),
  ];
  const hookExports = endpointMatches
    .map(([_, name, type]) => {
      return type === "query"
        ? `useLazy${toPascalCase(name)}Query`
        : `use${toPascalCase(name)}Mutation`;
    })
    .join(", ");

  if (existingApi.includes("export const {")) {
    existingApi = existingApi.replace(
      /export const {[\s\S]*} = .*Api;/,
      `export const { ${hookExports} } = ${serviceName}Api;`
    );
  } else {
    existingApi += `\nexport const { ${hookExports} } = ${serviceName}Api;\n`;
  }

  fs.writeFileSync(apiFile, existingApi, "utf8");
}

// ---------------------- Buat/update hooks.tsx ----------------------
const hooksFile = path.join(serviceFolder, "hooks.tsx");
const hookFnName = `use${pascalService}`;

let allQueryHooks = [];
let allMutationHooks = [];

const apiContent = fs.readFileSync(apiFile, "utf8");
const matches =
  apiContent.match(/^\s*(\w+): builder\.(query|mutation)/gm) || [];

matches.forEach((line) => {
  const name = line.split(":")[0].trim();
  if (/query$/i.test(line)) allQueryHooks.push(name);
  else allMutationHooks.push(name);
});

let hooksTemplate = `import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { ${matches
  .map((m) => {
    const n = m.split(":")[0].trim();
    return /query$/i.test(m)
      ? `useLazy${toPascalCase(n)}Query`
      : `use${toPascalCase(n)}Mutation`;
  })
  .join(", ")} } from "./api";

export const ${hookFnName} = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
`;

allQueryHooks.forEach((q) => {
  hooksTemplate += `  const [trigger${toPascalCase(
    q
  )}, ${q}Result] = useLazy${toPascalCase(q)}Query();\n`;
});

allMutationHooks.forEach((m) => {
  hooksTemplate += `  const [${m}Mutation, ${m}Result] = use${toPascalCase(
    m
  )}Mutation();\n`;
});

allQueryHooks.forEach((q) => {
  hooksTemplate += `\n  const ${q} = async (params: object) => {
    try {
      await trigger${toPascalCase(q)}(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };\n`;
});

allMutationHooks.forEach((m) => {
  const isCreate = m.toLowerCase().startsWith("create");

  if (isCreate) {
    hooksTemplate += `  const ${m} = async (payload: object) => {
    try { await ${m}Mutation(payload).unwrap(); }
    catch(err) { failureWithTimeout(err); }
  };\n`;
  } else {
    hooksTemplate += `  const ${m} = async ({ id, payload }: { id: string | number; payload: object }) => {
    try { await ${m}Mutation({ id, payload }).unwrap(); }
    catch(err) { failureWithTimeout(err); }
  };\n`;
  }
});

hooksTemplate += "  return {\n";
allQueryHooks.forEach((q) => (hooksTemplate += `    ${q}, ${q}Result,\n`));
allMutationHooks.forEach((m) => (hooksTemplate += `    ${m}, ${m}Result,\n`));
hooksTemplate += "  };\n};\n";

fs.writeFileSync(hooksFile, hooksTemplate, "utf8");

// ---------------------- Inject ke reducer.tsx ----------------------
if (fs.existsSync(reducerFile)) {
  let reducerCode = fs.readFileSync(reducerFile, "utf8");

  // Import api
  if (!reducerCode.includes(`{ ${serviceName}Api }`)) {
    reducerCode =
      `import { ${serviceName}Api } from './${serviceName}/api';\n` +
      reducerCode;
  }

  // Import slice reducer kalau ada
  if (withSlice && !reducerCode.includes(`{ ${serviceName}Reducer }`)) {
    reducerCode =
      `import { ${serviceName}Reducer } from './${serviceName}/slice';\n` +
      reducerCode;
  }

  // Tambahkan ke apiReducers
  if (/const apiReducers = {([\s\S]*?)}/.test(reducerCode)) {
    reducerCode = reducerCode.replace(
      /const apiReducers = {([\s\S]*?)}/,
      (match, p1) => {
        // cek apakah key sudah ada
        if (new RegExp(`\\[${serviceName}Api\\.reducerPath\\]`).test(p1)) {
          return match; // udah ada, ga usah ditambah
        }

        let body = p1.trim();
        // buang koma ganda dan koma terakhir kalau ada
        body = body.replace(/,+\s*$/, "");

        return `const apiReducers = {${
          body ? `\n${body},\n` : "\n"
        }  [${serviceName}Api.reducerPath]: ${serviceName}Api.reducer\n}`;
      }
    );
  } else {
    reducerCode += `\nconst apiReducers = { [${serviceName}Api.reducerPath]: ${serviceName}Api.reducer };\n`;
  }

  // Tambahkan ke sliceReducers kalau ada slice
  if (withSlice) {
    if (/const sliceReducers = {([\s\S]*?)}/.test(reducerCode)) {
      reducerCode = reducerCode.replace(
        /const sliceReducers = {([\s\S]*?)}/,
        (match, p1) => {
          // cek apakah key sudah ada
          if (new RegExp(`\\b${serviceName.toLowerCase()}\\s*:`).test(p1)) {
            return match; // udah ada, ga usah ditambah
          }

          let body = p1.trim();
          // buang koma ganda dan koma terakhir kalau ada
          body = body.replace(/,+\s*$/, "");

          return `const sliceReducers = {${
            body ? `\n${body},\n` : "\n"
          }  ${serviceName.toLowerCase()}: ${serviceName}Reducer\n}`;
        }
      );
    } else {
      reducerCode += `\nconst sliceReducers = { ${serviceName}: ${serviceName}Reducer };\n`;
    }
  }

  fs.writeFileSync(reducerFile, reducerCode, "utf8");
}

// ---------------------- Inject ke store.tsx ----------------------
if (fs.existsSync(storeFile)) {
  let storeCode = fs.readFileSync(storeFile, "utf8");

  // Import api
  if (!storeCode.includes(`{ ${serviceName}Api }`)) {
    storeCode =
      `import { ${serviceName}Api } from './${serviceName}/api';\n` + storeCode;
  }

  // ---------------------- Tambahkan ke apiMiddleware ----------------------
  if (/const apiMiddleware: Middleware\[\] = \[(.*?)\];/s.test(storeCode)) {
    storeCode = storeCode.replace(
      /const apiMiddleware: Middleware\[\] = \[(.*?)\];/s,
      (match, p1) => {
        // cek apakah sudah ada
        if (new RegExp(`\\b${serviceName}Api\\.middleware\\b`).test(p1)) {
          return match; // udah ada, jangan ditambah
        }

        let body = p1.trim();
        // buang koma ganda dan koma terakhir kalau ada
        body = body.replace(/,+\s*$/, "");

        return `const apiMiddleware: Middleware[] = [${
          body ? `\n${body},\n` : "\n"
        }  ${serviceName}Api.middleware\n]`;
      }
    );
  } else {
    storeCode += `\nconst apiMiddleware: Middleware[] = [ ${serviceName}Api.middleware ];\n`;
  }

  fs.writeFileSync(storeFile, storeCode, "utf8");
}

console.log(
  `✅ Service '${serviceName}' berhasil dibuat${
    withSlice ? " dengan slice" : ""
  } dan otomatis di-inject ke reducer & store.`
);
