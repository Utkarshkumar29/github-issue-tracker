import { useQuery } from "@tanstack/react-query";
import { fetchIssues } from "../api/github";

export const useIssues=((owner:string,repo:string)=>{
    const {data,isLoading,error}= useQuery({
        queryKey: ["issues",owner,repo],
        queryFn: () => fetchIssues(owner,repo)
    })
    return {data,isLoading,error}
})