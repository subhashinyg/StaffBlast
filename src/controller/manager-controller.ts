import { ControllerHandler } from "../utilities/handler/controller-handler";
import { CreateService } from "../service/create-service";
import { DeleteService } from "../service/delete-service";
import { DetailService } from "../service/detail-service";
import { ListService } from "../service/list-service";
import { UpdateService } from "../service/update-service";

export class ManagerController extends ControllerHandler{
    private detail_service = new DetailService();
    private create_service = new CreateService();
    private delete_service = new DeleteService();
    private update_service = new UpdateService();
    private list_service = new ListService();
}