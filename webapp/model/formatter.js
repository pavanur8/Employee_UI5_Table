/* eslint-disable linebreak-style */
sap.ui.define([], function () {
    "use strict";

    return {
        statusState: function (sStatus) {
            switch (sStatus) {
                case "Active": return "Success";
                case "On Leave": return "Warning";
                case "Inactive": return "Error";
                default: return "None";
            }
        },
        statusIcon: function (sStatus) {
            switch (sStatus) {
                case "Active": return "sap-icon://accept";
                case "On Leave": return "sap-icon://time-entry-request";
                case "Inactive": return "sap-icon://decline";
                default: return "";
            }
        },
        perfState: function (iValue) {
            if (iValue >= 80) { return "Success"; }
            if (iValue >= 50) { return "Warning"; }
            return "Error";
        },
        deptState: function (sDept) {
            switch (sDept) {
                case "IT": return "Information";
                case "HR": return "Success";
                case "Finance": return "Warning";
                case "Sales": return "Error";
                default: return "None";
            }
        },
        deptColor: function (sDept) {
            switch (sDept) {
                case "IT": return "Accent6";
                case "HR": return "Accent8";
                case "Finance": return "Accent2";
                case "Sales": return "Accent3";
                default: return "Accent10";
            }
        },
        initials: function (sName) {
            if (!sName) { return ""; }
            return sName.split(" ").map(function (s) { return s[0]; }).join("").substring(0, 2).toUpperCase();
        }
    };
});