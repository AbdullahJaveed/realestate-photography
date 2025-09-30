import { customAxios } from "./instense";
import { FormValues } from '@/types/booking-type';

const API_URL = process.env.NEXT_PUBLIC_API_LINK as string;

export const createBooking = async (payload: FormValues): Promise<any> => {
    const res = await customAxios.post(`${API_URL}online-booking/create`, payload);
    return res.data;
};
export const getBooking = async (email: string): Promise<any> => {
    const res = await customAxios.get(`${API_URL}online-booking/get/${email}`);
    return res.data;
};