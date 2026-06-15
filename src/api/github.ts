import axios from "axios"

const api= axios.create({
    baseURL: "https://api.github.com"
})

export const fetchIssues =async (owner: string, repo: string) => {
    const {data}= await api.get(`/repos/${owner}/${repo}/issues`)
    return data
}