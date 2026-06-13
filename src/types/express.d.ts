import "express-serve-static-core"

declare namespace Express{
    interface Request{
        user?:{
            userId:string;
        }
    }
}
export {};