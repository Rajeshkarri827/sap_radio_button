sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";
    return Controller.extend("naruto.radiobutton.controller.View1", {
        onInit: function () {
            var oModel = new JSONModel();
            oModel.loadData("../models/data.json");
            this.getView().setModel(oModel);
        }
    });
});
