import { AuthOption, OtpOption } from "@/types/auth-type";
import { customAxios } from "./instense";

const API_URL = process.env.NEXT_PUBLIC_API_LINK as string;

export const sendOtp = async (payload: AuthOption): Promise<any> => {
    const res = await customAxios.post(`${API_URL}auth/send-otp`, payload);
    return res.data;
};
export const verifyOtp = async (payload: OtpOption): Promise<any> => {
    const res = await customAxios.post(`${API_URL}auth/verify-otp`, payload);
    return res.data;
};
