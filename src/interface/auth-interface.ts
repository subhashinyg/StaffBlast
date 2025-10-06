
import { Moment } from "moment-timezone"

export interface IToken{
    token:string //token
}

export interface ITokenPayload {
    user_id: string, // user ID
    role?: string, // user role
    auth_id?: string // auth  ID
    
}

export interface ICreateDoc {
    updated_at?:Moment,
    created_at?:Moment,
    created_by?:string
}

export interface IAttachment {
    url:string,
    key:string,
    name:string
}
