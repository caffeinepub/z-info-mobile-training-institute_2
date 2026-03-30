import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Enquiry {
    name: string;
    address: string;
    timestamp: Time;
    mobile: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllEnquiries(): Promise<Array<Enquiry>>;
    getEnquiry(mobile: string): Promise<Enquiry>;
    submitEnquiry(name: string, mobile: string, address: string, timestamp: Time): Promise<void>;
}
