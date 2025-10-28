import { envs } from "./config";
import { AppRoutes } from "./presentation/routes";
import { Server } from "./presentation/server";

(async() =>{
    main();
})();

async function main(){

    const server = new Server({
        port: envs.PORT
    });

    server.start();
    server.setRoutes( AppRoutes.routes );
  
}