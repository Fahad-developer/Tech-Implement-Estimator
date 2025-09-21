import { LightningElement, track } from 'lwc';

export default class MyNewEstimate extends LightningElement {
    @track selectedLineItemType = '';
    @track lineItemName = '';
    @track lineItemDescription = '';
    @track showMaterialAndService = false;
    @track showMaterial = false;
    @track showService = false;

    // New: Measurement Info properties
    @track showLength = false;
    @track showArea = false;
    @track showVolume = false;
    @track showCircleFields = false;
    @track showSquareFields = false;
    @track showOtherFields = false;

    // Additional properties for Measurement fields
    @track lengthVal = 0;
    @track volumeVal = 0;
    @track areaOfCircle = 0;
    @track radiusOfCircle = 0;
    @track lengthOfSquare = 0;
    @track widthOfSquare = 0;
    @track areaOfSquare = 0;
    @track radiusOfOther = 0;
    @track lengthOfOther = 0;
    @track widthOfOther = 0;
    @track heightOfOther = 0;
    @track areaOfOther = 0;
    @track lengthOfVolume = 0;
    @track widthOfVolume = 0;
    @track heightOfVolume = 0;
    @track volumeOfVolume = 0;
    @track selectedAreaUnit = '';

    // Trackable properties for Material fields
    @track product = '';
    @track unitOfMeasurement = '';
    @track productCost = 0;
    @track retailPrice = 0;
    @track noOfItems = 0;
    @track totalPriceMaterial = 0;
    @track totalProductCostMaterial = 0;
    @track tax = 0;
    @track otherFixedCost = 0;
    @track discountPercentage = 0;
    @track discountPounds = 0;
    @track subTotal = 0;
    @track totalProductPriceMaterial = 0;

    // Trackable properties for Service fields
    @track serviceName = '';
    @track serviceUnitOfMeasurement = '';
    @track serviceCost = 0;
    @track serviceRetailPrice = 0;
    @track serviceNoOfItems = 0;
    @track serviceTotalPrice = 0;
    @track serviceTotalProductCost = 0;
    @track serviceDiscountPercentage = 0;
    @track serviceDiscountPounds = 0;
    @track serviceSubTotal = 0;
    @track serviceTax = 0;
    @track serviceOtherFixedCost = 0;
    @track totalServicePrice = 0;

    // Trackable properties for combined fields (Material & Service)
    @track productCombined = '';
    @track unitOfMeasurementCombined = '';
    @track productCostCombined = 0;
    @track retailPriceCombined = 0;
    @track noOfItemsCombined = 0;
    @track totalPriceCombined = 0;
    @track totalProductCostCombined = 0;
    @track taxCombined = 0;
    @track otherFixedCostCombined = 0;
    @track discountPercentageCombined = 0;
    @track discountPoundsCombined = 0;
    @track subTotalCombined = 0;
    @track totalProductPriceCombined = 0;
    @track serviceNameCombined = '';
    @track serviceUnitOfMeasurementCombined = '';
    @track serviceCostCombined = 0;
    @track serviceRetailPriceCombined = 0;
    @track serviceNoOfItemsCombined = 0;
    @track serviceTotalPriceCombined = 0;
    @track serviceTotalProductCostCombined = 0;
    @track serviceDiscountPercentageCombined = 0;
    @track serviceDiscountPoundsCombined = 0;
    @track serviceSubTotalCombined = 0;
    @track serviceTaxCombined = 0;
    @track serviceOtherFixedCostCombined = 0;
    @track totalServicePriceCombined = 0;

    handleCancel() {
        // Placeholder for Cancel button functionality
    }

    handleSave() {
        // Placeholder for Save button functionality
    }

    handleNameChange(event) {
        this.lineItemName = event.target.value;
    }

    handleDescriptionChange(event) {
        this.lineItemDescription = event.target.value;
    }

    handleLineItemTypeChange(event) {
        this.selectedLineItemType = event.target.value;

        this.showMaterialAndService = false;
        this.showMaterial = false;
        this.showService = false;

        if (this.selectedLineItemType === 'Material & Service') {
            this.showMaterialAndService = true;
        } else if (this.selectedLineItemType === 'Material') {
            this.showMaterial = true;
        } else if (this.selectedLineItemType === 'Service') {
            this.showService = true;
        }

        const allLabels = this.template.querySelectorAll('.line-item-detail-container .custom-radio');
        allLabels.forEach(label => {
            label.classList.remove('active');
        });

        const clickedLabel = this.template.querySelector(`.line-item-detail-container label[data-value="${this.selectedLineItemType}"]`);
        if (clickedLabel) {
            clickedLabel.classList.add('active');
        }
    }

    handleMeasurementTypeChange(event) {
        const selectedType = event.target.value;
        this.showLength = false;
        this.showArea = false;
        this.showVolume = false;

        // Clear all measurement values when switching types
        this.lengthVal = 0;
        this.areaOfCircle = 0;
        this.radiusOfCircle = 0;
        this.lengthOfSquare = 0;
        this.widthOfSquare = 0;
        this.areaOfSquare = 0;
        this.radiusOfOther = 0;
        this.lengthOfOther = 0;
        this.widthOfOther = 0;
        this.heightOfOther = 0;
        this.areaOfOther = 0;
        this.lengthOfVolume = 0;
        this.widthOfVolume = 0;
        this.heightOfVolume = 0;
        this.volumeOfVolume = 0;

        if (selectedType === 'Length') {
            this.showLength = true;
        } else if (selectedType === 'Area') {
            this.showArea = true;
        } else if (selectedType === 'Volume') {
            this.showVolume = true;
        }

        const allLabels = this.template.querySelectorAll('.measurement-container .custom-radio');
        allLabels.forEach(label => {
            label.classList.remove('active');
        });

        const clickedLabel = this.template.querySelector(`.measurement-container label[data-value="${selectedType}"]`);
        if (clickedLabel) {
            clickedLabel.classList.add('active');
        }
    }

    // Handlers for Measurement fields
    handleLengthChange(event) { this.lengthVal = parseFloat(event.target.value) || 0; }

    handleVolumeChange(event) { this.volumeVal = parseFloat(event.target.value) || 0; }

    // New handler for Area Unit button clicks
    handleAreaUnitClick(event) {
        const selectedUnit = event.target.dataset.unit;
        this.selectedAreaUnit = selectedUnit;

        // Reset all area field visibility to false
        this.showCircleFields = false;
        this.showSquareFields = false;
        this.showOtherFields = false;

        // Clear values of all area fields
        this.areaOfCircle = 0;
        this.radiusOfCircle = 0;
        this.lengthOfSquare = 0;
        this.widthOfSquare = 0;
        this.areaOfSquare = 0;
        this.radiusOfOther = 0;
        this.lengthOfOther = 0;
        this.widthOfOther = 0;
        this.heightOfOther = 0;
        this.areaOfOther = 0;

        // Show fields based on the button clicked
        if (selectedUnit === 'circle') {
            this.showCircleFields = true;
        } else if (selectedUnit === 'square') {
            this.showSquareFields = true;
        } else if (selectedUnit === 'other') {
            this.showOtherFields = true;
        }

        // Remove 'active' class from all area unit buttons
        const buttons = this.template.querySelectorAll('.area-unit-btn');
        buttons.forEach(button => {
            button.classList.remove('active');
        });

        // Add 'active' class to the clicked button
        event.target.classList.add('active');
    }

    // Handlers for circle fields
    handleCircleAreaChange(event) {
        this.areaOfCircle = parseFloat(event.target.value) || 0;
    }

    handleCircleRadiusChange(event) {
        this.radiusOfCircle = parseFloat(event.target.value) || 0;
    }

    // Handlers for square fields
    handleSquareLengthChange(event) {
        this.lengthOfSquare = parseFloat(event.target.value) || 0;
    }

    handleSquareWidthChange(event) {
        this.widthOfSquare = parseFloat(event.target.value) || 0;
    }

    handleSquareAreaChange(event) {
        this.areaOfSquare = parseFloat(event.target.value) || 0;
    }

    // Handlers for other fields
    handleOtherRadiusChange(event) {
        this.radiusOfOther = parseFloat(event.target.value) || 0;
    }
    handleOtherLengthChange(event) {
        this.lengthOfOther = parseFloat(event.target.value) || 0;
    }
    handleOtherWidthChange(event) {
        this.widthOfOther = parseFloat(event.target.value) || 0;
    }
    handleOtherHeightChange(event) {
        this.heightOfOther = parseFloat(event.target.value) || 0;
    }
    handleOtherAreaChange(event) {
        this.areaOfOther = parseFloat(event.target.value) || 0;
    }

    // New handlers for Volume fields
    handleVolumeLengthChange(event) {
        this.lengthOfVolume = parseFloat(event.target.value) || 0;
    }
    handleVolumeWidthChange(event) {
        this.widthOfVolume = parseFloat(event.target.value) || 0;
    }
    handleVolumeHeightChange(event) {
        this.heightOfVolume = parseFloat(event.target.value) || 0;
    }
    handleVolumeChange(event) {
        this.volumeOfVolume = parseFloat(event.target.value) || 0;
    }

    // Handlers for Material input fields
    handleProductChange(event) { this.product = event.target.value; }
    handleUnitOfMeasurementChange(event) { this.unitOfMeasurement = event.target.value; }
    handleProductCostChange(event) { this.productCost = parseFloat(event.target.value) || 0; }
    handleRetailPriceChange(event) { this.retailPrice = parseFloat(event.target.value) || 0; }
    handleNoOfItemsChange(event) { this.noOfItems = parseInt(event.target.value) || 0; }
    handleDiscountPercentageChange(event) { this.discountPercentage = parseFloat(event.target.value) || 0; }
    handleDiscountPoundsChange(event) { this.discountPounds = parseFloat(event.target.value) || 0; }
    handleTaxChange(event) { this.tax = parseFloat(event.target.value) || 0; }
    handleOtherFixedCostChange(event) { this.otherFixedCost = parseFloat(event.target.value) || 0; }

    // Handlers for Service input fields
    handleServiceNameChange(event) { this.serviceName = event.target.value; }
    handleServiceUnitOfMeasurementChange(event) { this.serviceUnitOfMeasurement = event.target.value; }
    handleServiceCostChange(event) { this.serviceCost = parseFloat(event.target.value) || 0; }
    handleServiceRetailPriceChange(event) { this.serviceRetailPrice = parseFloat(event.target.value) || 0; }
    handleServiceNoOfItemsChange(event) { this.serviceNoOfItems = parseInt(event.target.value) || 0; }
    handleServiceDiscountPercentageChange(event) { this.serviceDiscountPercentage = parseFloat(event.target.value) || 0; }
    handleServiceDiscountPoundsChange(event) { this.serviceDiscountPounds = parseFloat(event.target.value) || 0; }
    handleServiceTaxChange(event) { this.serviceTax = parseFloat(event.target.value) || 0; }
    handleServiceOtherFixedCostChange(event) { this.serviceOtherFixedCost = parseFloat(event.target.value) || 0; }

    // Handlers for Combined fields
    handleProductCombinedChange(event) { this.productCombined = event.target.value; }
    handleUnitOfMeasurementCombinedChange(event) { this.unitOfMeasurementCombined = event.target.value; }
    handleProductCostCombinedChange(event) { this.productCostCombined = parseFloat(event.target.value) || 0; }
    handleRetailPriceCombinedChange(event) { this.retailPriceCombined = parseFloat(event.target.value) || 0; }
    handleNoOfItemsCombinedChange(event) { this.noOfItemsCombined = parseInt(event.target.value) || 0; }
    handleDiscountPercentageCombinedChange(event) { this.discountPercentageCombined = parseFloat(event.target.value) || 0; }
    handleDiscountPoundsCombinedChange(event) { this.discountPoundsCombined = parseFloat(event.target.value) || 0; }
    handleTaxCombinedChange(event) { this.taxCombined = parseFloat(event.target.value) || 0; }
    handleOtherFixedCostCombinedChange(event) { this.otherFixedCostCombined = parseFloat(event.target.value) || 0; }
    handleTotalProductCostCombinedChange(event) { this.totalProductCostCombined = parseFloat(event.target.value) || 0; }
    handleTotalProductPriceCombinedChange(event) { this.totalProductPriceCombined = parseFloat(event.target.value) || 0; }
    handleTotalPriceCombinedChange(event) { this.totalPriceCombined = parseFloat(event.target.value) || 0; }
    handleServiceNameCombinedChange(event) { this.serviceNameCombined = event.target.value; }
    handleServiceUnitOfMeasurementCombinedChange(event) { this.serviceUnitOfMeasurementCombined = event.target.value; }
    handleServiceCostCombinedChange(event) { this.serviceCostCombined = parseFloat(event.target.value) || 0; }
    handleServiceRetailPriceCombinedChange(event) { this.serviceRetailPriceCombined = parseFloat(event.target.value) || 0; }
    handleServiceNoOfItemsCombinedChange(event) { this.serviceNoOfItemsCombined = parseInt(event.target.value) || 0; }
    handleServiceDiscountPercentageCombinedChange(event) { this.serviceDiscountPercentageCombined = parseFloat(event.target.value) || 0; }
    handleServiceDiscountPoundsCombinedChange(event) { this.serviceDiscountPoundsCombined = parseFloat(event.target.value) || 0; }
    handleServiceSubTotalCombinedChange(event) { this.serviceSubTotalCombined = parseFloat(event.target.value) || 0; }
    handleServiceTaxCombinedChange(event) { this.serviceTaxCombined = parseFloat(event.target.value) || 0; }
    handleServiceOtherFixedCostCombinedChange(event) { this.serviceOtherFixedCostCombined = parseFloat(event.target.value) || 0; }

    // New method for handling button clicks
    handleControlButtonClick(event) {
        const field = event.currentTarget.dataset.field;
        const action = event.currentTarget.dataset.action;
        let currentValue = parseFloat(this[field]) || 0;

        if (action === 'increase') {
            currentValue++;
        } else if (action === 'decrease') {
            currentValue--;
            if (currentValue < 0) {
                currentValue = 0;
            }
        }
        this[field] = currentValue;
    }

    toggleAccordion(event) {
        const accordionTrigger = event.currentTarget;
        const accordionContent = accordionTrigger.nextElementSibling;
        const icon = accordionTrigger.querySelector('.accordion-icon');

        const isOpen = accordionContent.classList.contains('open');

        if (isOpen) {
            accordionContent.style.height = accordionContent.scrollHeight + 'px';
            requestAnimationFrame(() => {
                accordionContent.style.height = '0';
            });
            accordionContent.classList.remove('open');
            icon.classList.remove('rotate');
        } else {
            accordionContent.style.height = accordionContent.scrollHeight + 'px';
            accordionContent.classList.add('open');
            icon.classList.add('rotate');

            accordionContent.addEventListener('transitionend', function setAuto() {
                if (accordionContent.classList.contains('open')) {
                    accordionContent.style.height = 'auto';
                }
                accordionContent.removeEventListener('transitionend', setAuto);
            });
        }
    }
}