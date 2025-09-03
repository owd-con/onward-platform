import { Button, Input, useEnigmaUI } from "@/components";
import type { RootState } from "@/services/store";
import { useUserProfile } from "@/services/user/profile/hooks";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const TabContentPassword = () => {
  const Form = useSelector((state: RootState) => state.form);
  const { showToast } = useEnigmaUI();

  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [oldPassword, setOldPassword] = useState<string>("");

  const { updateMePassword, updateMePasswordResult, getMe } = useUserProfile();

  const handleUpdate = () => {
    const payload = {
      password,
      confirm_password: confirmPassword,
    };

    updateMePassword(payload);
  };

  useEffect(() => {
    if (updateMePasswordResult.isSuccess) {
      getMe();
      showToast({
        message: updateMePasswordResult?.data?.message,
        type: "success",
        position: "top-end",
        duration: 5000,
      });
    }
  }, [updateMePasswordResult]);

  return (
    <div className='flex-1 flex flex-col min-h-0'>
      <div className='flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between py-4 border-b border-base-300'>
        <div>
          <h1 className='text-xl font-bold leading-8'>Password Information</h1>
          <p className='text-sm font-normal leading-5 text-base-content/50'>
            Update your password here.
          </p>
        </div>

        <div>
          <Button
            variant='primary'
            onClick={handleUpdate}
            isLoading={updateMePasswordResult.isLoading}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <div className='min-h-0 h-full overflow-y-auto scrollbar-hide'>
        <div className='py-4 space-y-4 w-full lg:w-4xl '>
          <Input
            required
            label='Old Password'
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            error={Form.errors?.old_password as string}
            type='password'
          />
          <Input
            required
            label='New Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={Form.errors?.password as string}
            type='password'
          />
          <Input
            required
            label='Confirm New Password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={Form.errors?.confirm_password as string}
            type='password'
          />
        </div>
      </div>
    </div>
  );
};

export default TabContentPassword;
