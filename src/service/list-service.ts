
export class ListService {
    // userList = async(query_filter:any,is_doc_count?:boolean):Promise<IUser[] | number> =>{
    //     let filter=objectSanitizer({role:query_filter.role})
    //     if(query_filter?.search){
    //         filter.first_name = { $regex: query_filter?.search, $options: 'i' }
    //     }
    //     if(is_doc_count){
    //         return UserModel.countDocuments(filter)
    //     }else{
    //         return UserModel.find(filter).sort({"created_at":"desc"})
    //         .skip((10 * PageNumberSanitizer(query_filter?.page)) - 10)
    //         .limit(10)
    //     }
    // }
}