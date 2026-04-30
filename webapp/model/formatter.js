sap.ui.define([], function () {
    "use strict";
    return {
        calculateTAT: function (badat, bedat) {

            // If PO not created → blank
            if (!badat || !bedat) {
                return "";
            }

            // Convert to Date
            var prDate = new Date(badat);
            var poDate = new Date(bedat);

            // Invalid date check
            if (isNaN(prDate) || isNaN(poDate)) {
                return "";
            }

            // Difference in milliseconds
            var diffTime = poDate - prDate;

            // Convert to days
            var diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

            // Only positive values
            return diffDays >= 0 ? diffDays  + " Days" : "";

        }
    };
});