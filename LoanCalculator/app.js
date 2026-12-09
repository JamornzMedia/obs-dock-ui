/**
 * Daily Loan & Interest Calculator App Logic
 * Default Interest Rate: 9% per year
 * Light Mode Theme Only
 * Mode 1: Enter Desired Net Cash -> Calculate Required Loan Principal
 * Mode 2: Enter Principal -> Calculate Net Cash Received (Auto Due Date: March 31 Next Year)
 * Toggle: Deduct Interest Upfront vs Deferred Interest Payment at Due Date
 * Features: Color Coded Input Groups, Enlarged Net Total (64px), Scroll To Top Button
 */

(function () {
    // --- State Variables ---
    let currentMode = 'mode_calc_principal'; // 'mode_calc_principal' or 'mode_calc_netcash'
    let selectedRate = 9; // percentage per year (default 9%)
    let isShareDeducted = true; // 3% share deduction toggle
    let isInterestDeductedUpfront = true; // Interest deduction upfront toggle
    let dueYear = null; // ปี ค.ศ. ของวันครบกำหนด 31 มี.ค. ที่เลือก (null = ค่าเริ่มต้น: ปีถัดจากปีที่เริ่ม)
    const DUE_YEAR_CHOICES = 5; // จำนวนปีให้เลือก

    // --- DOM Elements ---
    let modeTabs, amountInput, amountInputLabel, presetBtns, rateBtns, customRateInput;
    let startDateInput, endDateInput, autoDateBadge, shareToggle, interestDeductToggle, interestToggleDesc;
    let heroBadgeText, heroMainAmount, heroSubtext;
    let displaySelectedRate, displayTotalDays, displayDateRange, displayTotalInterest, displayDailyInterest, displayShareAmount, displayShareStatus, displayShareRateText;
    let statSecondaryTitle, displaySecondaryAmount, displayDeductStatus, displayDueDate, displayDaysRem;
    let inputDaysBadge, inputDateRangeText;
    let bannerText, tableRowNetCashInput, tableReqNetCash, tablePrincipal, tableRate, tableRateSub, tableStartDate, tableEndDate, tablePeriod;
    let tableDailyInterest, tableDaysSub, tableTotalInterest, tableInterestDeductRow, tableInterestDeductStatus, tableShareRow, tableShareAmount, gtTitle, gtSub, gtAmount, tableDueAmount;
    let formulaRateText, formulaMainText, formulaDaysText, copySummaryBtn, printBtn, toast, toastMsg, scrollToTopBtn;
    let dueYearButtons, tableRoundingRow, tablePrincipalRaw, tableActualNetCashRow, tableActualNetCash;
    let heroActualCash, heroActualCashAmount, heroActualCashSub;

    function initElements() {
        modeTabs = document.querySelectorAll('.mode-tab');
        amountInput = document.getElementById('amountInput');
        amountInputLabel = document.getElementById('amountInputLabel');
        presetBtns = document.querySelectorAll('.btn-preset');
        rateBtns = document.querySelectorAll('.btn-rate');
        customRateInput = document.getElementById('customRateInput');
        startDateInput = document.getElementById('startDateInput');
        endDateInput = document.getElementById('endDateInput');
        autoDateBadge = document.getElementById('autoDateBadge');
        shareToggle = document.getElementById('shareToggle');
        interestDeductToggle = document.getElementById('interestDeductToggle');
        interestToggleDesc = document.getElementById('interestToggleDesc');
        
        heroBadgeText = document.getElementById('heroBadgeText');
        heroMainAmount = document.getElementById('heroMainAmount');
        heroSubtext = document.getElementById('heroSubtext');
        
        displaySelectedRate = document.getElementById('displaySelectedRate');
        displayTotalDays = document.getElementById('displayTotalDays');
        displayDateRange = document.getElementById('displayDateRange');
        displayTotalInterest = document.getElementById('displayTotalInterest');
        displayDailyInterest = document.getElementById('displayDailyInterest');
        displayShareAmount = document.getElementById('displayShareAmount');
        displayShareStatus = document.getElementById('displayShareStatus');
        displayShareRateText = document.getElementById('displayShareRateText');
        
        statSecondaryTitle = document.getElementById('statSecondaryTitle');
        displaySecondaryAmount = document.getElementById('displaySecondaryAmount');
        displayDeductStatus = document.getElementById('displayDeductStatus');
        displayDueDate = document.getElementById('displayDueDate');
        displayDaysRem = document.getElementById('displayDaysRem');
        
        inputDaysBadge = document.getElementById('inputDaysBadge');
        inputDateRangeText = document.getElementById('inputDateRangeText');
        
        bannerText = document.getElementById('bannerText');
        tableRowNetCashInput = document.getElementById('tableRowNetCashInput');
        tableReqNetCash = document.getElementById('tableReqNetCash');
        tablePrincipal = document.getElementById('tablePrincipal');
        tableRate = document.getElementById('tableRate');
        tableRateSub = document.getElementById('tableRateSub');
        tableStartDate = document.getElementById('tableStartDate');
        tableEndDate = document.getElementById('tableEndDate');
        tablePeriod = document.getElementById('tablePeriod');
        tableDailyInterest = document.getElementById('tableDailyInterest');
        tableDaysSub = document.getElementById('tableDaysSub');
        tableTotalInterest = document.getElementById('tableTotalInterest');
        tableInterestDeductRow = document.getElementById('tableInterestDeductRow');
        tableInterestDeductStatus = document.getElementById('tableInterestDeductStatus');
        tableShareRow = document.getElementById('tableShareRow');
        tableShareAmount = document.getElementById('tableShareAmount');
        gtTitle = document.getElementById('gtTitle');
        gtSub = document.getElementById('gtSub');
        gtAmount = document.getElementById('gtAmount');
        tableDueAmount = document.getElementById('tableDueAmount');
        
        formulaRateText = document.getElementById('formulaRateText');
        formulaMainText = document.getElementById('formulaMainText');
        formulaDaysText = document.getElementById('formulaDaysText');
        
        copySummaryBtn = document.getElementById('copySummaryBtn');
        printBtn = document.getElementById('printBtn');
        toast = document.getElementById('toast');
        toastMsg = document.getElementById('toastMsg');
        scrollToTopBtn = document.getElementById('scrollToTopBtn');
        dueYearButtons = document.getElementById('dueYearButtons');
        tableRoundingRow = document.getElementById('tableRoundingRow');
        tablePrincipalRaw = document.getElementById('tablePrincipalRaw');
        tableActualNetCashRow = document.getElementById('tableActualNetCashRow');
        tableActualNetCash = document.getElementById('tableActualNetCash');
        heroActualCash = document.getElementById('heroActualCash');
        heroActualCashAmount = document.getElementById('heroActualCashAmount');
        heroActualCashSub = document.getElementById('heroActualCashSub');
    }

    function initApp() {
        initElements();
        initDates();
        attachEventListeners();
        calculateAndRender();
    }

    function initDates() {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        
        if (startDateInput && !startDateInput.value) {
            startDateInput.value = `${yyyy}-${mm}-${dd}`;
        }
        
        updateEndDateForMode();
    }

    function parseLocalDate(dateStr) {
        if (!dateStr) return new Date();
        const parts = dateStr.split('-');
        if (parts.length !== 3) return new Date();
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        const d = parseInt(parts[2], 10);
        if (isNaN(y) || isNaN(m) || isNaN(d)) return new Date();
        return new Date(y, m, d);
    }

    function updateEndDateForMode() {
        if (!startDateInput) return;
        const startVal = startDateInput.value;
        if (!startVal) return;

        const startDate = parseLocalDate(startVal);
        const startYear = startDate.getFullYear();

        // ปีที่เลือกต้องเป็น 31 มี.ค. ที่อยู่หลังวันเริ่ม ถ้าไม่ใช่ให้กลับไปใช้ค่าเริ่มต้น (ปีถัดไป)
        if (dueYear !== null && new Date(dueYear, 2, 31) <= startDate) dueYear = null;
        const targetYear = dueYear !== null ? dueYear : startYear + 1;

        if (currentMode === 'mode_calc_netcash') {
            // Mode 2: Auto-set to March 31 of the selected year (default: next year)
            endDateInput.value = `${targetYear}-03-31`;
            endDateInput.disabled = true;
            if (autoDateBadge) {
                autoDateBadge.textContent = `31 มี.ค. ${targetYear + 543}`;
                autoDateBadge.style.display = 'inline-block';
            }
        } else {
            // Mode 1: Default to March 31 of the selected year if empty or previously disabled
            if (endDateInput.disabled || !endDateInput.value) {
                endDateInput.value = `${targetYear}-03-31`;
            }
            endDateInput.disabled = false;
            if (autoDateBadge) autoDateBadge.style.display = 'none';
        }
        renderDueYearButtons();
    }

    // ปุ่มเลือกปีครบกำหนด 31 มี.ค. (แสดงเป็น พ.ศ.) เริ่มจาก 31 มี.ค. แรกหลังวันเริ่ม
    function renderDueYearButtons() {
        if (!dueYearButtons || !startDateInput.value) return;
        const startDate = parseLocalDate(startDateInput.value);
        let firstYear = startDate.getFullYear();
        if (new Date(firstYear, 2, 31) <= startDate) firstYear += 1;

        const endVal = endDateInput.value;
        dueYearButtons.innerHTML = '';
        for (let i = 0; i < DUE_YEAR_CHOICES; i++) {
            const y = firstYear + i;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-preset' + (endVal === `${y}-03-31` ? ' active' : '');
            btn.textContent = `31 มี.ค. ${y + 543}`;
            btn.addEventListener('click', () => {
                dueYear = y;
                endDateInput.value = `${y}-03-31`;
                updateEndDateForMode();
                calculateAndRender();
            });
            dueYearButtons.appendChild(btn);
        }
    }

    // ค่าหุ้น 3% ของเงินต้น ปัดขึ้นเป็นหลักร้อย เช่น 1,569.53 → 1,600
    function roundShare(principal) {
        const raw = Math.round(principal * 0.03 * 100) / 100;
        return Math.ceil(raw / 100) * 100;
    }

    function formatNumber(num) {
        return new Intl.NumberFormat('th-TH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);
    }

    function parseFormattedNumber(str) {
        if (!str) return 0;
        const cleanStr = str.toString().replace(/,/g, '');
        const val = parseFloat(cleanStr);
        return isNaN(val) ? 0 : val;
    }

    function formatThaiDate(dateObj) {
        if (!dateObj || isNaN(dateObj.getTime())) return '-';
        const monthsTH = [
            'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
            'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
        ];
        const day = dateObj.getDate();
        const month = monthsTH[dateObj.getMonth()];
        const yearBE = dateObj.getFullYear() + 543;
        return `${day} ${month} ${yearBE}`;
    }

    function calculateAndRender() {
        if (!amountInput || !startDateInput || !endDateInput) return;

        // 1. Input Amount
        const inputAmount = parseFormattedNumber(amountInput.value);

        // 2. Dates & Days
        const startDate = parseLocalDate(startDateInput.value);
        const endDate = parseLocalDate(endDateInput.value);
        
        let days = 0;
        if (startDate && endDate && !isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
            const diffTime = endDate.getTime() - startDate.getTime();
            days = Math.max(0, Math.round(diffTime / (1000 * 60 * 60 * 24)));
        }

        // 3. Calculation Factors
        const annualRateDecimal = selectedRate / 100;
        const periodInterestRate = (annualRateDecimal * days) / 365;
        const shareRate = isShareDeducted ? 0.03 : 0;
        const appliedInterestRateFactor = isInterestDeductedUpfront ? periodInterestRate : 0;

        let principal = 0;
        let netCash = 0;
        let shareAmount = 0;
        let dailyInterest = 0;
        let totalInterest = 0;
        let principalBeforeRounding = 0; // แบบที่ 1: ยอดเงินต้นก่อนปัดหลักพัน
        let actualNetCash = 0; // แบบที่ 1: เงินสดที่ได้รับจริงหลังปัดยอด

        if (currentMode === 'mode_calc_principal') {
            // MODE 1: Input is Desired Net Cash -> Calculate Required Loan Principal
            netCash = inputAmount;
            
            const deductionFactor = 1 - shareRate - appliedInterestRateFactor;
            if (deductionFactor > 0) {
                principalBeforeRounding = Math.round((netCash / deductionFactor) * 100) / 100;
                // ปัดยอดเงินต้นขึ้นเป็นหลักพันถ้วน เช่น 52,317.75 → 53,000
                principal = Math.ceil(principalBeforeRounding / 1000) * 1000;
            } else {
                principal = 0;
            }

            // ค่าหุ้นและดอกเบี้ยคิดจากยอดสัญญาที่ปัดแล้ว
            // เงินสดที่ได้รับจริงต้องมากกว่ายอดที่ลูกค้าต้องการเสมอ (อย่างน้อย 0.01 บาท)
            // ถ้าน้อยกว่าหรือเท่ากัน ให้เพิ่มยอดสัญญาอีก 1,000
            for (let guard = 0; guard < 100; guard++) {
                shareAmount = isShareDeducted ? roundShare(principal) : 0;
                dailyInterest = (principal * annualRateDecimal) / 365;
                totalInterest = dailyInterest * days;
                actualNetCash = principal - shareAmount - (isInterestDeductedUpfront ? totalInterest : 0);
                if (principal === 0 || Math.round((actualNetCash - netCash) * 100) >= 1) break;
                principal += 1000;
            }

            // Update UI Labels & Top Hero Card for Mode 1
            if (amountInputLabel) amountInputLabel.textContent = 'จำนวนเงินสดคงเหลือที่ต้องการได้รับ (บาท)';
            if (heroBadgeText) heroBadgeText.textContent = 'ยอดเงินต้นที่ต้องทำสัญญา (ยอดกู้)';
            if (heroMainAmount) heroMainAmount.textContent = formatNumber(principal);
            
            let heroDesc = `ปัดขึ้นเป็นหลักพันจากยอดคำนวณ ฿${formatNumber(principalBeforeRounding)} | อัตราดอกเบี้ย <strong>${selectedRate.toFixed(2)}% ต่อปี</strong>`;
            if (isShareDeducted) heroDesc += ` + ค่าหุ้น (3%) ฿${formatNumber(shareAmount)}`;
            if (isInterestDeductedUpfront) heroDesc += ` + หักดอกเบี้ยล่วงหน้า ฿${formatNumber(totalInterest)}`;
            else heroDesc += ` (ไม่หักดอกเบี้ยล่วงหน้า)`;
            if (heroSubtext) heroSubtext.innerHTML = heroDesc;

            if (statSecondaryTitle) statSecondaryTitle.textContent = 'เงินสดที่ได้รับจริง';
            if (displaySecondaryAmount) displaySecondaryAmount.textContent = `฿${formatNumber(actualNetCash)}`;
            if (displayDeductStatus) displayDeductStatus.textContent = `ต้องการ ฿${formatNumber(netCash)} (เกินมา ฿${formatNumber(Math.max(0, actualNetCash - netCash))})`;

            if (heroActualCash) heroActualCash.style.display = '';
            if (heroActualCashAmount) heroActualCashAmount.textContent = `฿${formatNumber(actualNetCash)}`;
            if (heroActualCashSub) heroActualCashSub.textContent = `ต้องการ ฿${formatNumber(netCash)} · เกินมา ฿${formatNumber(Math.max(0, actualNetCash - netCash))}`;

            if (tableRoundingRow) tableRoundingRow.style.display = 'table-row';
            if (tablePrincipalRaw) tablePrincipalRaw.textContent = `฿${formatNumber(principalBeforeRounding)}`;
            if (tableActualNetCashRow) tableActualNetCashRow.style.display = 'table-row';
            if (tableActualNetCash) tableActualNetCash.textContent = `฿${formatNumber(actualNetCash)}`;

            if (bannerText) bannerText.innerHTML = `<strong>แบบที่ 1:</strong> กำหนดเงินสดที่ต้องการรับ ➔ คำนวณหายอดสัญญากู้ | อัตราดอกเบี้ย <strong>${selectedRate.toFixed(2)}% ต่อปี</strong> (${isInterestDeductedUpfront ? 'หักดอกเบี้ยล่วงหน้า' : 'ไม่หักดอกเบี้ยล่วงหน้า'})`;
            
            if (tableRowNetCashInput) tableRowNetCashInput.style.display = 'table-row';
            if (tableReqNetCash) tableReqNetCash.textContent = `฿${formatNumber(netCash)}`;
            
            if (gtTitle) gtTitle.textContent = 'ยอดเงินต้นที่ต้องทำสัญญา (Principal)';
            if (gtSub) gtSub.textContent = `ยอดสัญญาคำนวณจากดอกเบี้ย ${selectedRate.toFixed(2)}% + ค่าหุ้น ${isShareDeducted ? '3%' : '0%'}`;
            if (gtAmount) gtAmount.textContent = `฿${formatNumber(principal)}`;

            if (formulaMainText) formulaMainText.innerHTML = `<strong>สูตรยอดเงินกู้สัญญา:</strong> เงินสดต้องการ ÷ (1 - %ค่าหุ้น - %ดอกเบี้ยล่วงหน้า) แล้วปัดขึ้นเป็นหลักพัน (ค่าหุ้นและดอกเบี้ยคิดจากยอดที่ปัดแล้ว)`;

        } else {
            // MODE 2: Input is Principal -> Calculate Net Cash Received
            principal = inputAmount;
            
            shareAmount = isShareDeducted ? roundShare(principal) : 0;
            dailyInterest = (principal * annualRateDecimal) / 365;
            totalInterest = dailyInterest * days;
            
            const deductedInterestInMode2 = isInterestDeductedUpfront ? totalInterest : 0;
            netCash = principal - shareAmount - deductedInterestInMode2;

            // Update UI Labels & Top Hero Card for Mode 2
            if (amountInputLabel) amountInputLabel.textContent = 'จำนวนเงินต้นตามสัญญา (บาท)';
            if (heroBadgeText) heroBadgeText.textContent = 'จำนวนเงินสดคงเหลือที่จะได้รับ';
            if (heroMainAmount) heroMainAmount.textContent = formatNumber(netCash);
            
            let heroDesc = `คำนวณจาก เงินต้น ฿${formatNumber(principal)} - อัตราดอกเบี้ย <strong>${selectedRate.toFixed(2)}% ต่อปี</strong>`;
            if (isShareDeducted) heroDesc += ` - หักค่าหุ้น (3%) ฿${formatNumber(shareAmount)}`;
            if (isInterestDeductedUpfront) heroDesc += ` - หักดอกเบี้ยล่วงหน้า ฿${formatNumber(totalInterest)}`;
            else heroDesc += ` (ไม่หักดอกเบี้ยล่วงหน้า)`;
            if (heroSubtext) heroSubtext.innerHTML = heroDesc;

            if (statSecondaryTitle) statSecondaryTitle.textContent = 'เงินต้นตามสัญญา';
            if (displaySecondaryAmount) displaySecondaryAmount.textContent = `฿${formatNumber(principal)}`;
            if (displayDeductStatus) displayDeductStatus.textContent = isInterestDeductedUpfront ? 'หักดอกเบี้ยล่วงหน้า' : 'ไม่หักดอกเบี้ยล่วงหน้า';

            if (bannerText) bannerText.innerHTML = `<strong>แบบที่ 2:</strong> กำหนดเงินต้นสัญญา ➔ สรุปคงเหลือเงินสด | อัตราดอกเบี้ย <strong>${selectedRate.toFixed(2)}% ต่อปี</strong> (${isInterestDeductedUpfront ? 'หักดอกเบี้ยล่วงหน้า' : 'ไม่หักดอกเบี้ยล่วงหน้า'})`;
            
            if (tableRowNetCashInput) tableRowNetCashInput.style.display = 'none';
            if (tableRoundingRow) tableRoundingRow.style.display = 'none';
            if (heroActualCash) heroActualCash.style.display = 'none'; // แบบที่ 2 ยอดหลักคือเงินสดคงเหลืออยู่แล้ว
            if (tableActualNetCashRow) tableActualNetCashRow.style.display = 'none';
            
            if (gtTitle) gtTitle.textContent = 'จำนวนเงินสดคงเหลือที่จะได้รับ';
            if (gtSub) gtSub.textContent = `เงินสดรับสุทธิโอนเข้าบัญชีหลังคำนวณดอกเบี้ย ${selectedRate.toFixed(2)}%`;
            if (gtAmount) gtAmount.textContent = `฿${formatNumber(netCash)}`;

            if (formulaMainText) formulaMainText.innerHTML = `<strong>สูตรเงินสดสุทธิ:</strong> เงินต้น - ค่าหุ้น (3%) ${isInterestDeductedUpfront ? '- ดอกเบี้ยล่วงหน้า' : '(ไม่หักดอกเบี้ยล่วงหน้า)'}`;
        }

        const startThai = formatThaiDate(startDate);
        const endThai = formatThaiDate(endDate);
        const dateRangeStr = `${startThai} - ${endThai}`;

        // 4. Update Shared Stat Cards
        if (displaySelectedRate) displaySelectedRate.textContent = `${selectedRate.toFixed(2)}%`;
        if (displayTotalDays) displayTotalDays.textContent = `${days} วัน`;
        if (displayDateRange) displayDateRange.textContent = dateRangeStr;
        if (inputDaysBadge) inputDaysBadge.textContent = `${days} วัน`;
        if (inputDateRangeText) inputDateRangeText.textContent = dateRangeStr;

        if (displayTotalInterest) displayTotalInterest.textContent = `฿${formatNumber(totalInterest)}`;
        if (displayDailyInterest) displayDailyInterest.textContent = `เฉลี่ยวันละ ฿${formatNumber(dailyInterest)}`;
        
        if (displayShareAmount) displayShareAmount.textContent = isShareDeducted ? `฿${formatNumber(shareAmount)}` : '฿0.00';
        if (displayShareStatus) displayShareStatus.textContent = isShareDeducted ? '3% ของเงินต้นสัญญา (ปัดขึ้นหลักร้อย)' : 'ไม่หักค่าหุ้น';
        if (displayShareRateText) displayShareRateText.textContent = isShareDeducted ? '3%' : '0%';

        if (displayDueDate) displayDueDate.textContent = endThai;
        if (displayDaysRem) displayDaysRem.textContent = `เริ่มคิดวันที่ ${startThai}`;

        // 5. Update Table Summary
        if (tablePrincipal) tablePrincipal.textContent = `฿${formatNumber(principal)}`;
        if (tableRate) tableRate.textContent = `${selectedRate.toFixed(2)}% ต่อปี`;
        if (tableRateSub) tableRateSub.textContent = `${selectedRate.toFixed(2)}%`;
        if (tableStartDate) tableStartDate.textContent = startThai;
        if (tableEndDate) tableEndDate.textContent = endThai;
        if (tablePeriod) tablePeriod.textContent = `${days} วัน`;
        if (tableDaysSub) tableDaysSub.textContent = `${days} วัน`;
        if (tableDailyInterest) tableDailyInterest.textContent = `฿${formatNumber(dailyInterest)} / วัน`;
        if (tableTotalInterest) tableTotalInterest.textContent = `฿${formatNumber(totalInterest)}`;
        
        // Table Interest Deduction Status Row
        if (tableInterestDeductRow && tableInterestDeductStatus) {
            if (isInterestDeductedUpfront) {
                tableInterestDeductStatus.textContent = `หักล่วงหน้า -฿${formatNumber(totalInterest)}`;
                tableInterestDeductStatus.className = 'text-right font-mono text-danger';
            } else {
                tableInterestDeductStatus.textContent = `ไม่หักล่วงหน้า (ชำระ ณ วันครบกำหนด)`;
                tableInterestDeductStatus.className = 'text-right font-mono text-cyan';
            }
        }

        if (tableShareRow) {
            if (isShareDeducted) {
                tableShareRow.style.display = 'table-row';
                if (tableShareAmount) tableShareAmount.textContent = `-฿${formatNumber(shareAmount)}`;
            } else {
                tableShareRow.style.display = 'none';
            }
        }

        if (tableDueAmount) {
            if (isInterestDeductedUpfront) {
                tableDueAmount.textContent = `฿${formatNumber(principal)} (ชำระคืนเฉพาะเงินต้น)`;
            } else {
                const totalDueAtEnd = principal + totalInterest;
                tableDueAmount.textContent = `฿${formatNumber(totalDueAtEnd)} (เงินต้น ฿${formatNumber(principal)} + ดอกเบี้ย ฿${formatNumber(totalInterest)})`;
            }
        }

        if (formulaRateText) formulaRateText.innerHTML = `<strong>อัตราดอกเบี้ย:</strong> <span class="text-gold text-bold">${selectedRate.toFixed(2)}% ต่อปี</span> (ดอกเบี้ยวันละ ฿${formatNumber(dailyInterest)})`;
        if (formulaDaysText) formulaDaysText.innerHTML = `<strong>ระยะเวลาคิดดอกเบี้ย:</strong> ${startThai} ถึง ${endThai} (รวม ${days} วัน)`;
    }

    function attachEventListeners() {
        // Mode Selector Tabs
        modeTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                modeTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentMode = tab.dataset.mode;
                updateEndDateForMode();
                calculateAndRender();
            });
        });

        // Amount Input Auto Format
        if (amountInput) {
            amountInput.addEventListener('input', (e) => {
                let rawValue = e.target.value.replace(/,/g, '');
                
                if (!isNaN(rawValue) && rawValue !== '') {
                    const formatted = new Intl.NumberFormat('th-TH').format(parseFloat(rawValue));
                    e.target.value = formatted;
                } else if (rawValue === '') {
                    e.target.value = '';
                }
                
                presetBtns.forEach(btn => btn.classList.remove('active'));
                calculateAndRender();
            });
        }

        // Preset Buttons
        presetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                presetBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const amt = parseFloat(btn.dataset.amount);
                amountInput.value = formatNumber(amt).replace('.00', '');
                calculateAndRender();
            });
        });

        // Interest Rate Buttons (5%, 7%, 8%, 9%)
        rateBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                rateBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (customRateInput) customRateInput.value = '';
                selectedRate = parseFloat(btn.dataset.rate);
                calculateAndRender();
            });
        });

        // Custom Interest Rate Input
        if (customRateInput) {
            customRateInput.addEventListener('input', (e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val >= 0) {
                    rateBtns.forEach(b => b.classList.remove('active'));
                    selectedRate = val;
                    calculateAndRender();
                }
            });
        }

        // Dates Input Change
        if (startDateInput) {
            startDateInput.addEventListener('change', () => {
                updateEndDateForMode();
                calculateAndRender();
            });
        }

        if (endDateInput) {
            endDateInput.addEventListener('change', () => {
                const [y, m, d] = endDateInput.value.split('-');
                dueYear = (m === '03' && d === '31') ? parseInt(y, 10) : null;
                renderDueYearButtons();
                calculateAndRender();
            });
        }

        // Interest Deduct Upfront Toggle Switch
        if (interestDeductToggle) {
            interestDeductToggle.addEventListener('change', (e) => {
                isInterestDeductedUpfront = e.target.checked;
                if (interestToggleDesc) {
                    interestToggleDesc.textContent = isInterestDeductedUpfront 
                        ? 'หักดอกเบี้ยออกจากเงินสดรับสุทธิทันที' 
                        : 'ชำระดอกเบี้ยเมื่อครบกำหนด (ไม่หักล่วงหน้า)';
                }
                calculateAndRender();
            });
        }

        // Share Toggle Switch
        if (shareToggle) {
            shareToggle.addEventListener('change', (e) => {
                isShareDeducted = e.target.checked;
                calculateAndRender();
            });
        }

        // Copy Summary Button
        if (copySummaryBtn) {
            copySummaryBtn.addEventListener('click', () => {
                const modeName = currentMode === 'mode_calc_principal' 
                    ? 'แบบที่ 1: กำหนดเงินสดที่ต้องการรับ ➔ คำนวณหายอดกู้' 
                    : 'แบบที่ 2: กำหนดเงินต้นสัญญา ➔ สรุปคงเหลือเป็นเงินสด';
                
                const summaryText = `📋 **สรุปรายงานการคำนวณดอกเบี้ยรายวัน**
เงื่อนไข: ${modeName}
----------------------------------
${currentMode === 'mode_calc_principal' ? '💵 เงินสดสุทธิที่ต้องการรับ: ฿' + (tableReqNetCash ? tableReqNetCash.textContent : '0.00') + '\n' : ''}💰 ยอดเงินต้นทำสัญญา: ฿${tablePrincipal ? tablePrincipal.textContent : '0.00'}
📈 อัตราดอกเบี้ย: ${selectedRate.toFixed(2)}% ต่อปี
📅 วันที่เริ่มคิดดอกเบี้ย: ${tableStartDate ? tableStartDate.textContent : '-'}
🏁 กำหนดวันที่ชำระ: ${tableEndDate ? tableEndDate.textContent : '-'}
⏱️ ระยะเวลาคิดดอกเบี้ย: ${tablePeriod ? tablePeriod.textContent : '0 วัน'}
💵 ดอกเบี้ยต่อวัน: ${tableDailyInterest ? tableDailyInterest.textContent : '0.00'}
🔥 รวมดอกเบี้ยทั้งหมด: ฿${tableTotalInterest ? tableTotalInterest.textContent : '0.00'}
💸 การหักดอกเบี้ย: ${isInterestDeductedUpfront ? 'หักล่วงหน้า ณ วันกู้' : 'ไม่หักล่วงหน้า (ชำระ ณ วันครบกำหนด)'}
🛡️ หักค่าหุ้น 3%: ${isShareDeducted ? (tableShareAmount ? tableShareAmount.textContent : '0.00') : 'ไม่หัก'}
${currentMode === 'mode_calc_principal' ? '🔢 ยอดคำนวณก่อนปัดหลักพัน: ' + (tablePrincipalRaw ? tablePrincipalRaw.textContent : '-') + '\n💵 เงินสดที่ได้รับจริง: ' + (tableActualNetCash ? tableActualNetCash.textContent : '-') + '\n' : ''}----------------------------------
✨ **${currentMode === 'mode_calc_principal' ? 'ยอดเงินต้นสัญญาที่ต้องทำกู้: ฿' + (heroMainAmount ? heroMainAmount.textContent : '0.00') : 'จำนวนเงินสดสุทธิที่จะได้รับ: ฿' + (heroMainAmount ? heroMainAmount.textContent : '0.00')}**
📌 ยอดชำระคืน ณ วันครบกำหนด: ${tableDueAmount ? tableDueAmount.textContent : '0.00'}`;

                navigator.clipboard.writeText(summaryText).then(() => {
                    showToast('คัดลอกสรุปข้อมูลลงคลิปบอร์ดแล้ว!');
                }).catch(err => {
                    showToast('ไม่สามารถคัดลอกได้');
                });
            });
        }

        // Print Button
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                const printNotice = document.getElementById('printDateNotice');
                if (printNotice) {
                    const today = new Date();
                    printNotice.textContent = `วันที่พิมพ์เอกสาร: ${formatThaiDate(today)}`;
                }
                window.print();
            });
        }

        // Scroll To Top Floating Button Listener
        window.addEventListener('scroll', () => {
            if (!scrollToTopBtn) return;
            if (window.scrollY > 220) {
                scrollToTopBtn.classList.remove('hidden');
            } else {
                scrollToTopBtn.classList.add('hidden');
            }
        });

        if (scrollToTopBtn) {
            scrollToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    function showToast(msg) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }

    // GUARANTEED INITIALIZATION
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }
})();
