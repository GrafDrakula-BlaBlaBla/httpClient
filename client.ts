
import { ofetch, FetchOptions } from 'ofetch'


export enum HttpClientMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
}

interface IHttpExecutor<Options = any> {
    request<T>(method: HttpClientMethod, url: string, options?: Options): Promise<T>
}

class OfetchExecutor implements IHttpExecutor<FetchOptions<'json'>> {
    async request<T>(method: HttpClientMethod, url: string, options?: FetchOptions<'json'>): Promise<T> {
        return ofetch<T>(url, { method, responseType: 'json', ...options })
    }
}

interface IHttpClientMethod {
    get<T>(url: string, params?: Record<string, any>, headers?: Record<string, string>): Promise<T>;
    post<Req, Res>(url: string, body: Req, headers?: Record<string, string>): Promise<Res>;
}


class HttpClientAdapter implements IHttpClientMethod {
    private httpExecutor: IHttpExecutor;
    private baseUrl: string;
    private defaultHeaders: Record<string, string>;

    constructor(
        httpClient: IHttpExecutor, 
        baseUrl: string,
        defaultHeaders: Record<string, string>
    ) {
        this.httpExecutor = httpClient
        this.baseUrl = baseUrl
        this.defaultHeaders = defaultHeaders
    }

     private mergeHeaders(headers?: Record<string, string>) {
        return { ...this.defaultHeaders, ...(headers || {})}
    }

    async get<T>(path: string, params?: Record<string, any>, headers?: Record<string, string>): Promise<T> {
        return this.httpExecutor.request(
            HttpClientMethod.GET, 
            `${this.baseUrl}${path}`, 
            { 
                params, 
                headers: this.mergeHeaders(headers) 
            }
        )
    }

    async post<Request, Response>(path: string, body: Request, headers?: Record<string, string>): Promise<Response> {
        return this.httpExecutor.request(HttpClientMethod.POST, `${this.baseUrl}${path}`, {
            body,
            headers: this.mergeHeaders(headers)
        })
    }
}


const bearerToken = ''
const executor = new OfetchExecutor()
export const httpClient = new HttpClientAdapter(
    executor, 
    'http://localhost:3000', 
    {'Authorization': `Bearer ${bearerToken}`}
)
