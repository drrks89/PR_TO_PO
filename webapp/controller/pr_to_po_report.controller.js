sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/prtopo/prtopo/model/formatter"

], (Controller,formatter) => {
    "use strict";

    return Controller.extend("com.prtopo.prtopo.controller.pr_to_po_report", {
        formatter: formatter,
        onInit: function () {

            this.getView().byId("smartTable").attachInitialise(function () {
                var oTable = this.getView().byId("smartTable").getTable();

                oTable.addColumn(new sap.m.Column({
                    header: new sap.m.Text({ text: "TAT" })
                }));

                oTable.attachUpdateFinished(this.onTableUpdate, this);
            }.bind(this));

        },
        onTableUpdate: function (oEvent) {

            var oTable = this.getView().byId("smartTable").getTable();
            var oItems = oTable.getItems();

            oItems.forEach(function (item) {
                var context = item.getBindingContext();

                if (!context) return;
                var data = context.getObject();
                var tat = this.formatter.calculateTAT(data.BADAT, data.BEDAT);

                if (item.getCells().length <= oTable.getColumns().length) {
                    item.addCell(new sap.m.Text({ text: tat }));
                }
            }.bind(this));
        },

        onBeforeRebindTable: function (oEvent) {
            var oSmartFilterBar = this.getView().byId("smartFilterBar");
            var oFilterData = oSmartFilterBar.getFilterData();
            var oPlantField = oSmartFilterBar.getControlByKey("WERKS");

            if (!oFilterData.WERKS || oFilterData.WERKS.length === 0) {
                if (oPlantField) {
                    oPlantField.setValueState("Error");
                    oPlantField.setValueStateText("Plant is mandatory");
                    oPlantField.focus();
                }
                oEvent.preventDefault();
                sap.m.MessageBox.error("Plant is mandatory");
            } else {
                if (oPlantField) {
                    oPlantField.setValueState("None");
                }
            }
        }
    });
});