
import { ControllerHandler } from "../utilities/handler/controller-handler";
import { JwtHandler } from "../utilities/handler/jwt-handler";
import { CreateService } from "../service/create-service";
import { DeleteService } from "../service/delete-service";
import { DetailService } from "../service/detail-service";
import { ListService } from "../service/list-service";
import { UpdateService } from "../service/update-service";


export class AuthController extends ControllerHandler {;
    private jwt_handler = new JwtHandler();
    private detail_service = new DetailService();
    private create_service = new CreateService();
    private delete_service = new DeleteService();
    private update_service = new UpdateService();
    private list_service = new ListService();

    // Profile = async (request: ExpressRequest, response: ExpressResponse) => {
    //     try {
    //         const user = request?.user;
    //         return this.jsonResponse<IUser>(response, user)
    //     } catch (e) {
    //         this.error(response, 500, null, e)
    //     }
    // }
}