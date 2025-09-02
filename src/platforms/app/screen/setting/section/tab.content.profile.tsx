import { Avatar, Button, FileInput, Input } from "@/components";
import type { RootState } from "@/services/store";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { useUserProfile } from "@/services/user/profile/hooks";
import { useEffect, useState } from "react";
import { MdVerified, MdWarning } from "react-icons/md";
import { useSelector } from "react-redux";

const TabContentProfile = () => {
  const User = useSelector((state: RootState) => state.userProfile.user);
  const Form = useSelector((state: RootState) => state.form);
  const { upload, cancel, progress, isUploading, error } =
    usePresignedUploader("avatar");
  const [url, setUrl] = useState<string | null>(null);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [fName, setFName] = useState<string>("");
  const [lName, setLName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const { updateMe, updateMeResult, getMe } = useUserProfile();

  const handleUpdate = () => {
    const payload = {
      first_name: fName,
      last_name: lName,
      email: "",
      phone,
    };

    updateMe(payload);
  };

  // 👇 New handleUpload
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatar(URL.createObjectURL(file));

    try {
      const { downloadUrl } = await upload(file);
      setAvatar(downloadUrl);
    } catch {
      // error state is already handled by usePresignedUploader
    }
  };

  useEffect(() => {
    setFName(User?.first_name ?? "");
    setLName(User?.last_name ?? "");
    setEmail(User?.email ?? "");
    setPhone(User?.phone ?? "");
  }, [User]);

  useEffect(() => {
    if (updateMeResult.isSuccess) {
      getMe();
    }
  }, [updateMeResult]);

  return (
    <div className='flex-1 flex flex-col min-h-0'>
      <div className='flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between py-4 border-b border-base-300'>
        <div>
          <h1 className='text-xl font-bold leading-8'>Personal Information</h1>
          <p className='text-sm font-normal leading-5 text-base-content/50'>
            Update your personal details here.
          </p>
        </div>

        <div>
          <Button
            variant='primary'
            onClick={handleUpdate}
            isLoading={updateMeResult.isLoading}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <div className='min-h-0 h-full overflow-y-auto scrollbar-hide'>
        <div className='py-4 space-y-4 w-full lg:w-4xl '>
          <FileInput
            placeholder='JPG or PNG (max. 500x500px)'
            prefix={
              <Avatar
                placeholder={!avatar}
                mask='circle'
                size='md'
                src={avatar ?? ""}
              >
                A
              </Avatar>
            }
            size='md'
            label='profile Picture'
            hint={
              isUploading
                ? `Uploading… ${progress}%`
                : "JPG or PNG (max.500x500px)"
            }
            onChange={handleUpload}
            // onChange={(e) => {
            //   const file = e.target.files?.[0];
            //   if (file) {
            //     setAvatar(URL.createObjectURL(file));
            //   }
            // }}
          />
          {isUploading && (
            <div className='w-full bg-base-200 rounded mt-2'>
              <div
                className='bg-primary h-2 rounded'
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {error && <div className='text-error text-sm'>{error}</div>}

          <div className='flex gap-4'>
            <Input
              required
              label='first name'
              value={fName}
              onChange={(e) => setFName(e.target.value)}
              error={Form.errors?.first_name as string}
            />
            <Input
              required
              label='last name'
              value={lName}
              onChange={(e) => setLName(e.target.value)}
              error={Form.errors?.last_name as string}
            />
          </div>
          <Input
            label='Email address'
            variant={!User?.is_verified ? "warning" : "default"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            prefix={User?.is_verified ? <MdVerified /> : <MdWarning />}
            suffix={
              !User?.is_verified && (
                <Button
                  size='xs'
                  variant='primary'
                  styleType='link'
                  className='text-primary'
                >
                  Verify your email
                </Button>
              )
            }
            disabled={User?.social_id !== ""}
            error={Form.errors?.email as string}
            hint={!User?.is_verified ? "Your email is not verified" : ""}
          />
          <Input
            label='Phone number'
            placeholder='Write your phone number'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={Form.errors?.phone as string}
          />
        </div>
      </div>
    </div>
  );
};

export default TabContentProfile;
