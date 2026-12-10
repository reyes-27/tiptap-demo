import { type filterItemOut } from "../types"
export const filterItem = ({item}:{item:filterItemOut}) =>{
    return(
        <option value={item.id}>{item.name}</option>
    )
}