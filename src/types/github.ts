export interface GitHubUser{
    login: string;
    avatar_url: string;
}

export interface GitHubLabel{
    id: number;
    name: string;
    color: string;
}

export interface GitHubIssue {
    id: number;
    number: number;
    title: string;
    state: "open" | "closed";
    user:GitHubUser
    labels:GitHubLabel[]
    comments: number;
    created_at: string;
}

export interface IssueFilters {
  state: "open" | "closed" | "all"
  page: number
}