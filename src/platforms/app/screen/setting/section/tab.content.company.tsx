import { Avatar, Button, FileInput, Input } from "@/components";
import { useCompany } from "@/services/company/hooks";
import type { RootState } from "@/services/store";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const TabContentCompany = () => {
  // const Company = useSelector((state: RootState) => state.userProfile.company);
  const Form = useSelector((state: RootState) => state.form);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [fName, setFName] = useState<string>("");
  const [lName, setLName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const { getCompaniesMe, updateCompaniesMe, updateCompaniesMeResult } =
    useCompany();

  const handleUpdate = () => {
    const payload = {
      first_name: fName,
      last_name: lName,
      email: "",
      phone,
    };

    updateCompaniesMe(payload);
  };

  useEffect(() => {}, []);

  useEffect(() => {
    if (updateCompaniesMeResult.isSuccess) {
      getCompaniesMe();
    }
  }, [updateCompaniesMeResult]);

  useEffect(() => {
    getCompaniesMe();
  }, []);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between py-4 border-b border-base-300">
        <div>
          <h1 className="text-xl font-bold leading-8">Company Information</h1>
          <p className="text-sm font-normal leading-5 text-base-content/50">
            Update your company information here.
          </p>
        </div>

        <div>
          <Button
            variant="primary"
            onClick={handleUpdate}
            isLoading={updateCompaniesMeResult.isLoading}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <div className="min-h-0 h-full overflow-y-auto ">
        <div className="border-b-2 border-dashed border-base-300 pb-6">
          <div className="space-y-4 w-full lg:w-4xl py-4">
            <FileInput
              placeholder="JPG or PNG (max. 500x500px)"
              prefix={
                <Avatar
                  placeholder={!avatar}
                  mask="circle"
                  size="md"
                  src={avatar ?? ""}
                >
                  A
                </Avatar>
              }
              size="md"
              label="company logo"
              hint="jpg or png (max.500x500px)"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setAvatar(URL.createObjectURL(file));
                }
              }}
            />
            <div className="flex gap-4">
              <Input
                required
                label="company name"
                value={fName}
                placeholder="Write your company name"
                onChange={(e) => setFName(e.target.value)}
                error={Form.errors?.first_name as string}
              />
              <Input
                required
                label="company legal name"
                value={lName}
                placeholder="Write your company legal name"
                onChange={(e) => setLName(e.target.value)}
                error={Form.errors?.last_name as string}
              />
            </div>
            <Input
              label="company Phone number"
              placeholder="Write your company phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={Form.errors?.phone as string}
            />
            <Input
              label="company address"
              placeholder="Write your company address"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={Form.errors?.phone as string}
            />
            <Input
              label="Region"
              placeholder="Write your company region of service"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={Form.errors?.phone as string}
            />
          </div>
        </div>
        <div className="border-b-2 border-dashed border-base-300 pb-6">
          <div className="py-4 border-b border-base-300">
            <h1 className="text-xl font-bold leading-8">
              Service & Operational
            </h1>
            <p className="text-sm font-normal leading-5 text-base-content/50">
              Update your company legal information.
            </p>
          </div>
          <div className="space-y-4 w-full lg:w-4xl py-4">
            <div className="flex gap-4">
              <Input
                required
                label="Service type"
                value={fName}
                placeholder="choose your company service type"
                onChange={(e) => setFName(e.target.value)}
                error={Form.errors?.first_name as string}
              />
              <Input
                required
                label="Operational Areas"
                value={lName}
                placeholder="choose your company Operational Areas"
                onChange={(e) => setLName(e.target.value)}
                error={Form.errors?.last_name as string}
              />
            </div>
          </div>
        </div>

        <div className="border-b-2 border-dashed border-base-300 pb-6">
          <div className="py-4 border-b border-base-300">
            <h1 className="text-xl font-bold leading-8">Legal Information</h1>
            <p className="text-sm font-normal leading-5 text-base-content/50">
              Update your company legal information.
            </p>
          </div>
          <div className="space-y-4 w-full lg:w-4xl py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                required
                label="SIUP/NIB No."
                value={fName}
                placeholder="Write your company license"
                onChange={(e) => setFName(e.target.value)}
                error={Form.errors?.first_name as string}
              />
              <Input
                required
                label="NPWP No."
                value={lName}
                placeholder="Write your company tax number"
                onChange={(e) => setLName(e.target.value)}
                error={Form.errors?.last_name as string}
              />
              <Input
                required
                label="PKP"
                value={lName}
                placeholder="choose..."
                onChange={(e) => setLName(e.target.value)}
                error={Form.errors?.last_name as string}
              />
              <Input
                required
                label="PPH23"
                value={lName}
                placeholder="choose..."
                onChange={(e) => setLName(e.target.value)}
                error={Form.errors?.last_name as string}
              />
              <div className="md:col-span-2">
                <Input
                  required
                  label="SIPJPT"
                  value={lName}
                  placeholder="choose your company Operational Areas"
                  onChange={(e) => setLName(e.target.value)}
                  error={Form.errors?.last_name as string}
                />
              </div>
              <FileInput
                size="md"
                label="SIUP NIB"
                hint="Max. 5mb"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
              />
              <FileInput
                size="md"
                label="NPWP"
                hint="Max. 5mb"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
              />
              <FileInput
                size="md"
                label="PKP"
                hint="Max. 5mb"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
              />
              <FileInput
                size="md"
                label="SKET23"
                hint="Max. 5mb"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
              />
              <FileInput
                size="md"
                label="KTP/SIM"
                hint="Max. 5mb"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
              />
              <FileInput
                size="md"
                label="POWER OF ATTORNEY"
                hint="Max. 5mb"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabContentCompany;
