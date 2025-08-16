// async get<T>(url: string, params?: Record<string, any>, headers?: Record<string, string>): Promise<T> {
        // return this.httpClient.get(url, { params, headers })
        // return this.httpClient(url, {
        //     method: 'GET',
        //     params,
        //     headers: this.mergeHeaders(headers)
        // })
    // }


    // class ApiClientMethods implements IApiClientMethods {

//     private httpClient: any;

//     constructor(httpClient: any) {
//         this.httpClient = httpClient
//     }

//     private mergeHeaders(headers?: Record<string, string>) {
//         return { ...this.defaultHedars, ...(headers || {})}
//     }


//     async get<T>(url: string, params?: Record<string, any>, headers?: Record<string, string>): Promise<T> {
//         return this.httpClient.get(url, { params, headers: this.mergeHeaders(headers) })
//     }

//     async post<Request, Responce>(url: string, body: Request, headers?: Record<string, string>): Promise<Responce> {
//         return this.httpClient.post(url, {
//             body,
//             headers: this.mergeHeaders(headers)
//         })
//     }
// }