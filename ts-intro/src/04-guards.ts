function pretty(arg: string | number): string | number {
    return typeof arg === 'string' ? arg.trim() : +arg.toFixed(2)
}

console.log(pretty('    Hello      '))
console.log(pretty(3.1516926))

class SuccsessResponse {
    headers: string[];
    body: string;

    constructor(headers: string[], body: string) {
        this.headers = headers;
        this.body = body;
    }
}

class ErrorResponse {
    headers: string[];
    code: number;

    constructor(headers: string[], code: number) {
        this.headers = headers;
        this.code = code;
    }
}

function responseHandler(response: SuccsessResponse | ErrorResponse): {message: string | number} {
    if (response instanceof SuccsessResponse) {
        return {message: response.body}
    }else {
        return {message: response.code}
    }
}

const success = new SuccsessResponse(['Content-Type', 'application/json'], '{name:"Jonh"})');
const error = new ErrorResponse([], 400);
console.log(success);
console.log(error);