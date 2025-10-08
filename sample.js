var oComplexJSON = {
    "empTable": [
      {
        "empId": 1000001,
        "empName": "Madhu",
        "salary": 5000,
        "currency": "USD"
      },
      {
        "empId": 1000002,
        "empName": "Munni",
        "salary": 4000,
        "currency": "USD"
      }
    ],
    "cities": [
      {
        "cityName": "Hyderabad",
        "state": "Telangana"
      },
      {
        "cityName": "Vizag",
        "state": "Andra"
      }
    ],
    "gender": {
      "M": "Male",
      "F": "Female"
    }
  };

var strJson = JSON.stringify(oComplexJSON);
console.log(strJson);
console.log(JSON.parse(strJson));