export const formatResponse = (data) => {
    return {
        success: true,
        data: data,
    };
};

export const handleError = (error) => {
    console.error(error);
    return {
        success: false,
        message: error.message || 'An error occurred',
    };
};