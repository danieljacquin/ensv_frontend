export const getMessageFromError = (error: any) => {
    let message = 'something went wrong!';

    if(!error.response) return message;

    const { data } = error.response;

    if(!data) return message;

    if(!data.error) return message;

    message = data.error;

    return message;
}