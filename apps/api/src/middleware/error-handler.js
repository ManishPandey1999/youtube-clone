import {HttpError} from "../utils/http-error.js";

export function notFound(req, res) {
    throw new HttpError(404, "route Not Found")
}

export function errorHandler(err, req, res, next) {
    if(err instanceof HttpError) {
        return res.status(err.status).json({error: err.message});
    }
    if(err.type === "entity.parse.failed") {
        return res.status(400).json({error: "Wrong JSON"});
    }
    if(err.type === "entity.too.large") {
        return res.status(413).json({error: "Request body too large"});
    }
    if(err.status >= 400 && err.status < 500) {
        return res.status(err.status).json({error: "wrong request"});
    }
    console.error(err);
    res.status(500).json({error: "Internal Server Error"});
}