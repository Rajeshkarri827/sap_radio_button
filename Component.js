sap.ui.define([
    "sap/ui/core/UIComponent",
    "naruto/radiobutton/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("naruto.radiobutton.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});