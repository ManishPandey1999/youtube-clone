import { listVideos, getVideo, createVideo, deleteVideo } from "./videos.controller.js";

export function matchVideoRoute(method, path){
    if(path === "/api/videos"){
        if(method === "GET") return listVideos;
        if(method === "POST") return createVideo;
    }

    const match = path.match(/^\/api\/videos\/([^/]+)$/);
    if(match && method === "GET"){
        return(req, res) => getVideo(req, res, match[1]);
    }

    if(match && method === "DELETE") {
        return (req, res) => deleteVideo(req, res, match[1]);
    }

    return null;
}
