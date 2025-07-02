class APIutils {

    constructor(apiContext, loginPayload) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }
    
    async getToken() {
        // Login API
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            }
        )
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    }

    async getOrderId(createOrderPayload) {
        let response = {};
        response.token = await this.getToken();
        
        // Create Order API
        const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: createOrderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                },
            })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        response.orderId = orderResponseJson.orders[0];
        console.log(response.orderId);
        return response;
    }
}

module.exports = { APIutils };