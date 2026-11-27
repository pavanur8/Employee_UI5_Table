sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "../model/formatter",
    "sap/ui/core/Fragment"
    
], (Controller, JSONModel, Filter, FilterOperator,formatter,Fragment) => {
    "use strict";

    return Controller.extend("com.pavan.table.formatter.tableandformatter.controller.Home", {
        formatter: formatter,
        onInit() {
                 var aEmployees = [
                { userId: "U1001", name: "Pavan Kumar",   email: "pavan@company.com",  department: "IT",      location: "Bengaluru", status: "Active",   performance: 92, salary: 1250000 },
                { userId: "U1002", name: "Anita Sharma",  email: "anita@company.com",  department: "HR",      location: "Mumbai",    status: "Active",   performance: 85, salary: 980000 },
                { userId: "U1003", name: "Rahul Verma",   email: "rahul@company.com",  department: "Finance", location: "Delhi",     status: "On Leave", performance: 67, salary: 1100000 },
                { userId: "U1004", name: "Sneha Reddy",   email: "sneha@company.com",  department: "Sales",   location: "Hyderabad", status: "Active",   performance: 78, salary: 890000 },
                { userId: "U1005", name: "Karthik Rao",   email: "karthik@company.com",department: "IT",      location: "Chennai",   status: "Inactive", performance: 41, salary: 760000 },
                { userId: "U1006", name: "Divya Nair",    email: "divya@company.com",  department: "Finance", location: "Kochi",     status: "Active",   performance: 88, salary: 1050000 },
                { userId: "U1007", name: "Rahul Mehta",   email: "arjun@company.com",  department: "IT",   location: "Pune",      status: "On Leave", performance: 55, salary: 820000 },
                { userId: "U1008", name: "Virat Kholi",   email: "arjun@company.com",  department: "IT",   location: "Delhi",      status: "Active", performance: 55, salary: 820000 },
                { userId: "U1009", name: "Arjun",   email: "arjun@company.com",  department: "Sales",   location: "Chennai",      status: "Inactive", performance: 55, salary: 80000 },
                { userId: "U1010", name: "Meera Iyer",    email: "meera@company.com",  department: "HR",      location: "Bengaluru", status: "Active",   performance: 95, salary: 1020000 }
            ];

            var oData = {
                employees: aEmployees,
                kpi: {
                    total: aEmployees.length,
                    active: aEmployees.filter(function (e) { return e.status === "Active"; }).length,
                    leave: aEmployees.filter(function (e) { return e.status === "On Leave"; }).length,
                    inactive: aEmployees.filter(function (e) { return e.status === "Inactive"; }).length
                }
            };

            this.getView().setModel(new JSONModel(oData));
        },
		onSearch: function(oEvent) {
		var sQuery = oEvent.getParameter("newValue") || oEvent.getParameter("query") || "";
            var aFilters = [];

            if (sQuery) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("name", FilterOperator.Contains, sQuery),
                        new Filter("department", FilterOperator.Contains, sQuery),
                        new Filter("location", FilterOperator.Contains, sQuery)
                    ],
                    and: false
                }));
            }

            this.byId("employeeTable").getBinding("items").filter(aFilters);
		},

       onUserPress: function(oEvent) {
    var oItem = oEvent.getParameter("listItem") || oEvent.getSource();

            // find the context whatever the model name is
            var oContext = oItem.getBindingContext();
            if (!oContext) {
                var oBindingContexts = oItem.oBindingContexts || {};
                var sModelName = Object.keys(oBindingContexts)[0];
                oContext = sModelName !== undefined ? oItem.getBindingContext(sModelName) : null;
            }

            if (!oContext) {
                console.error("No binding context. Models on row:", Object.keys(oItem.oBindingContexts || {}));
                return;
            }

            var sPath = oContext.getPath();

            if (!this._pDialog) {
                this._pDialog = Fragment.load({
                    id: this.getView().getId(),
                    name: "com.pavan.table.formatter.tableandformatter.fragments.UserDetails",
                    controller: this
                }).then((oDialog) => {
                    this.getView().addDependent(oDialog);
                    return oDialog;
                });
            }

            this._pDialog.then((oDialog) => {
                oDialog.bindElement(sPath);
                oDialog.open();
            });
       },
       onCloseButtonPress: function( ){
            this._pDialog.then(function (oDialog) {
                oDialog.close();
            });
       }
    });
});

