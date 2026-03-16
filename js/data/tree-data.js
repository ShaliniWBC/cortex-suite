const cortexData = [
  {
    "id": "cc001",
    "parentId": null,
    "name": "Customer Cortex",
    "description": "Customer Cortex gives a holistic view of a customer and is the primary enterprise data product that will provide a comprehensive set of features, scores and attributes that can be used to personalise customer experience.",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc002",
    "parentId": "cc001",
    "name": "Core Profile",
    "description": "To understand who the customers are, split across brands, digital activities",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc003",
    "parentId": "cc001",
    "name": "Financial Profile",
    "description": "Income, expense, and liability patterns for each of the customers",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc004",
    "parentId": "cc001",
    "name": "Product Profile",
    "description": "To understand which products do the customers buy, split across FDPs",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc005",
    "parentId": "cc001",
    "name": "Risk Profile",
    "description": "Risk patterns for each of the customers, Insights and Indicators",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc006",
    "parentId": "cc002",
    "name": "Segmentations",
    "description": "Different Customer Segmentations",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc007",
    "parentId": "cc002",
    "name": "Customer Insights",
    "description": "Customer Related Insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc008",
    "parentId": "cc003",
    "name": "Customer Insights",
    "description": "Customer Related Insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc009",
    "parentId": "cc003",
    "name": "Product Insights",
    "description": "Product Related Insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc011",
    "parentId": "cc004",
    "name": "Product Insights",
    "description": "Product Related Insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc012",
    "parentId": "cc005",
    "name": "Customer Insights",
    "description": "Customer Related Insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc013",
    "parentId": "cc005",
    "name": "Product Insights",
    "description": "Product Related Insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc014",
    "parentId": "cc006",
    "name": "Generational Segments",
    "description": "Generation wise segmentation e.g. Millennials (MILNL), Generation Z (GENZ) etc.",
    "table": "EDP001_CUST",
    "column": "gener_segmnt_type_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc015",
    "parentId": "cc006",
    "name": "Age Grouping Band",
    "description": "Age wise segmentation e.g. 25-34, 45-54 etc.",
    "table": "EDP001_CUST",
    "column": "age_band_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc016",
    "parentId": "cc006",
    "name": "Fin Resiliency Score",
    "description": "Financial Resiliency Score",
    "table": "EDP001_CUST",
    "column": "fin_resiliency_segmnt_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc017",
    "parentId": "cc006",
    "name": "Tenure with Bank",
    "description": "Tenure with bank wise segmentation - Code/Band for Relationship/Tenure with the bank e.g. 1-2 years, 5-10 years etc.",
    "table": "EDP001_CUST",
    "column": "cust_rlshp_band_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc018",
    "parentId": "cc006",
    "name": "Source/Brand Segments",
    "description": "Brand wise segmentation - Code to determine the sourcing brand e.g. WBC, SGB etc.",
    "table": "EDP001_CUST",
    "column": "brnd_silo_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc019",
    "parentId": "cc006",
    "name": "Customer Type",
    "description": "Customer type wise segmentation - Code to determine the customer type e.g. Individual, Organization etc.",
    "table": "EDP001_CUST",
    "column": "party_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc023",
    "parentId": "cc007",
    "name": "Digital Activity",
    "description": "Digital activity wise segmentation",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc024",
    "parentId": "cc007",
    "name": "Offset Account Indicator",
    "description": "Flag for Offset Account",
    "table": "edp001_cust_insight, where cust_insight_type_cd = 'CUST_OFFSET_IND'",
    "column": "cust_insight_val",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc025",
    "parentId": "cc007",
    "name": "Predictive Insights",
    "description": "AI/ML Model Scores",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc026",
    "parentId": "cc023",
    "name": "Active in Last 90 Days",
    "description": "Flag for digital activity in last 90 days",
    "table": "EDP001_CUST_INSIGHT",
    "column": "DIGITAL_ACTIVE_LAST_90D",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc027",
    "parentId": "cc025",
    "name": "Cross Sell",
    "description": "Models used for Cross Sell",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc028",
    "parentId": "cc025",
    "name": "Retention",
    "description": "Models used for Retention",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc029",
    "parentId": "cc025",
    "name": "Enable Growth",
    "description": "Models used to enable Growth",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc030",
    "parentId": "cc027",
    "name": "WBC Mybank Cross Sell Model",
    "description": "WBC Mybank Cross Sell Model",
    "table": "edp001_analytical_model_lov",
    "column": "W_MBANK_X_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc031",
    "parentId": "cc027",
    "name": "SGB Consumer Credit Cards Cross sell with Pre-approved or Non-Preapproved offers",
    "description": "This model predicts the likelihood that SGB consumer customers with pre-approved or non-pre-approved offers will open new Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "S_CON_CC_PA_NPA_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc032",
    "parentId": "cc027",
    "name": "SGB Consumer Credit Cards Reward and Non-reward Cross sell",
    "description": "This model predicts the likelihood that a Credit Card opened by a SGB consumer customer is a Reward Card",
    "table": "edp001_analytical_model_lov",
    "column": "S_CON_CC_RWD_NRWD_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc033",
    "parentId": "cc027",
    "name": "SGB Consumer Credit Card Cross Sell Model",
    "description": "This model predicts the likelihood that SGB consumer customers will open new Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "S_CON_CC_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc034",
    "parentId": "cc027",
    "name": "WBC Credit Card Cross sell",
    "description": "This model predicts the likelihood that WBC consumer customers will open Generic Consumer Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCALLGEN_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc035",
    "parentId": "cc027",
    "name": "WBC Altitude Black Credit Card Cross Sell",
    "description": "This model predicts the likelihood that WBC consumer customers will open 'Altitude Black' Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCALTBLK_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc036",
    "parentId": "cc027",
    "name": "WBC Altitude Platinum Credit Card Cross Sell",
    "description": "This model predicts the likelihood that WBC customers will open Altitude Platinum Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCALTPLAT_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc037",
    "parentId": "cc027",
    "name": "WBC Altitude Credit Card Cross Sell",
    "description": "WBC Altitude Credit Card Cross Sell",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCALT_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc038",
    "parentId": "cc027",
    "name": "WBC Flex Credit Card Cross Sell",
    "description": "WBC Flex Credit Card Cross Sell",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCFLEX_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc039",
    "parentId": "cc027",
    "name": "WBC Low Fee Credit Card Cross Sell",
    "description": "WBC Low Fee Credit Card Cross Sell",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCLOWFEE_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc040",
    "parentId": "cc027",
    "name": "WBC Lite Credit Card Cross Sell",
    "description": "This model predicts the likelihood that WBC consumer customers will open new 'Lite' Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCLITE_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc041",
    "parentId": "cc027",
    "name": "WBC Low Rate Credit Card Cross sell",
    "description": "This model predicts the likelihood that WBC consumer customers will open 'Low Rate' Credit Card in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_CCLOWRATE_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc042",
    "parentId": "cc027",
    "name": "SGB Transaction Account cross sell model",
    "description": "To predict likelihood that a customer who are likely to take up transaction accounts",
    "table": "edp001_analytical_model_lov",
    "column": "S_TRAN_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc043",
    "parentId": "cc027",
    "name": "WBC Choice Cross Sell",
    "description": "WBC Choice Cross Sell",
    "table": "edp001_analytical_model_lov",
    "column": "W_CHOICE_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc044",
    "parentId": "cc027",
    "name": "WBC Consumer Transaction Cross sell",
    "description": "This model predicts the likelihood that a WBC consumer customer will open Transaction account",
    "table": "edp001_analytical_model_lov",
    "column": "W_CON_TRAN_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc045",
    "parentId": "cc027",
    "name": "SGB Home Loan Customers IPL Cross sell Model",
    "description": "This model predicts the likelihood of a SGB Home Loan customer will open an Investment Property Loan in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "S_HL_CUST_IPL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc046",
    "parentId": "cc027",
    "name": "SGB Investment Property Loan Cross sell",
    "description": "SGB Investment Property Loan Cross sell",
    "table": "edp001_analytical_model_lov",
    "column": "SGB_IPL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc047",
    "parentId": "cc027",
    "name": "SGB Owner Occupied Home Loan Cross sell",
    "description": "This model predicts the likelihood that a SGB consumer customer will open Owner Occupied Home Loan in the third month",
    "table": "edp001_analytical_model_lov",
    "column": "SGB_OOHL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc048",
    "parentId": "cc027",
    "name": "WBC Investment Property Loan Cross sell",
    "description": "This model predicts the likelihood that WBC customers who currently do not hold Investment Property Loans will open Investment Property Loans in the next two months.",
    "table": "edp001_analytical_model_lov",
    "column": "W_IPL_X_V3",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc049",
    "parentId": "cc027",
    "name": "WBC IPL Mortgage Cross Sell Model",
    "description": "This model predicts the likelihood of a WBC consumer will open IPL Mortgage after two month",
    "table": "edp001_analytical_model_lov",
    "column": "W_IPLXSELL_X_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc050",
    "parentId": "cc027",
    "name": "WBC Owner Occupied Home Loan Cross sell",
    "description": "The model predicts the likelihood that WBC customers who currently do not hold Owner Occupied Home Loans will open Owner Occupied Homeloans in the third month",
    "table": "edp001_analytical_model_lov",
    "column": "W_OOHL_X_V3",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc051",
    "parentId": "cc027",
    "name": "SGB SME Business Savings Cross sell",
    "description": "This model predicts the likelihood that a SGB SME customer (Relationship Managed SME or Branch Managed SME) will open Business Savings products",
    "table": "edp001_analytical_model_lov",
    "column": "S_SME_BUS_SAV_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc052",
    "parentId": "cc027",
    "name": "WBC Business Cash Reserve and Bonus Cross Sell for PBB",
    "description": "WBC Business Cash Reserve and Bonus Cross Sell for PBB",
    "table": "edp001_analytical_model_lov",
    "column": "W_BCRB_XS_PBB",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc053",
    "parentId": "cc027",
    "name": "WBC SME Business Lending Cross sell",
    "description": "WBC SME Business Lending Cross sell",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUS_LEND_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc054",
    "parentId": "cc027",
    "name": "WBC SME Business Overdraft Cross sell",
    "description": "This model predicts the likelihood that a WBC SME customer will open Business Overdraft in the third month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUS_OVERDRAFT_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc055",
    "parentId": "cc027",
    "name": "WBC SME Business Products Cross sell",
    "description": "This model predicts the likelihood that a WBC SME customer will open a Business Product in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUS_PROD_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc056",
    "parentId": "cc027",
    "name": "WBC SME Business Savings Cross sell",
    "description": "This model predicts the likelihood that WBC SME customers will open Business Savings in the 2nd month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUS_SAV_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc057",
    "parentId": "cc027",
    "name": "WBC SME Foreign Exchange Cross sell",
    "description": "This model predicts the likelihood that a WBC SME customer will open that account in the next two months.",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_FX_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc058",
    "parentId": "cc027",
    "name": "WBC SME Merchant Card Not Present Cross sell",
    "description": "This model predicts the likelihood that WBC SME customers will open a Card Not Present Merchant product in the second month.",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_MERCH_CNP_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc059",
    "parentId": "cc027",
    "name": "WBC SME Merchant Card Present Cross sell",
    "description": "This model predicts the likelihood that WBC SME customers will open a Card Present Merchant product in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_MERCH_CP_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc060",
    "parentId": "cc027",
    "name": "WBC SME Merchant (Card Present) Cross sell",
    "description": "This model predicts the likelihood that WBC SME customers will open Card Present Merchant product in the 2nd month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_MERCH_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc061",
    "parentId": "cc027",
    "name": "WBC SME Term Deposit Cross sell",
    "description": "This model predicts the likelihood that WBC SME customers will open Term Deposit in the 2nd month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_TD_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc062",
    "parentId": "cc027",
    "name": "WBC SME Equipment Finance Cross sell",
    "description": "This model predicts the likelihood that WBC SME customers will open WEF in the 2nd month",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_WEF_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc063",
    "parentId": "cc027",
    "name": "SGB Unsecured PL Cross sell",
    "description": "This model predicts the likelihood that SGB consumer customers will open Unsecured Personal Loan in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "S_UPL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc064",
    "parentId": "cc027",
    "name": "WBC Flexiloan Cross sell",
    "description": "This model predicts the likelihood that WBC consumer customers will open Flexiloan in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_FLEXILOAN2_X_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc065",
    "parentId": "cc027",
    "name": "WBC Unsecured PL Cross sell",
    "description": "This model predicts the likelihood that a WBC consumer customer will open Unsecured Personal Loan in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_UPL_X_V1",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc066",
    "parentId": "cc027",
    "name": "WBC Consumer Life Savings Cross sell",
    "description": "This model perdicts the likelihood that WBC consumer customers will open Life Savings product",
    "table": "edp001_analytical_model_lov",
    "column": "W_CON_LIFE_SAV_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc067",
    "parentId": "cc027",
    "name": "WBC Consumer Reward Saver Cross sell",
    "description": "WBC Consumer Reward Saver Cross sell",
    "table": "edp001_analytical_model_lov",
    "column": "W_CON_RSAV_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc068",
    "parentId": "cc027",
    "name": "WBC Consumer Term Deposit Cross sell",
    "description": "This model predicts the likelihood that WBC consumer customers who currently do not hold Term Deposit will open Term Deposit in the second month.",
    "table": "edp001_analytical_model_lov",
    "column": "W_CON_TD_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc069",
    "parentId": "cc027",
    "name": "WBC Micro SME Home Loan Cross Sell Model",
    "description": "WBC Micro SME Home Loan Cross Sell Model",
    "table": "edp001_analytical_model_lov",
    "column": "W_Bus_HL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc070",
    "parentId": "cc027",
    "name": "WBC MICRO SME Business Overdraft Cross Sell Model",
    "description": "This model predicts the likelihood of a WBC Micro SME customer to open Business Overdraft facility in three months",
    "table": "edp001_analytical_model_lov",
    "column": "W_MSME_BUS_OVERDRAFT_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc071",
    "parentId": "cc027",
    "name": "WBC MICRO SME Business Credit Card Cross sell",
    "description": "This model predicts the likelihood that WBC Micro SME customers will take up Business Credit Cards in the next two months",
    "table": "edp001_analytical_model_lov",
    "column": "W_MSME_CC_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc072",
    "parentId": "cc027",
    "name": "WBC Micro SME Merchant Cross sell",
    "description": "This model predicts the likelihood that a WBC Micro SME customer will open that account in the next two months.",
    "table": "edp001_analytical_model_lov",
    "column": "W_MSME_MERCHANT_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc073",
    "parentId": "cc028",
    "name": "RRB Digital Activity Reengagement Model",
    "description": "RRB Digital Activity Reengagement Model",
    "table": "edp001_analytical_model_lov",
    "column": "S_DIG_REENGAGEMENT",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc074",
    "parentId": "cc028",
    "name": "RRB Digital Retention Model",
    "description": "RRB Digital Retention Model",
    "table": "edp001_analytical_model_lov",
    "column": "S_DIGRETAIN_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc075",
    "parentId": "cc028",
    "name": "WBC Digital Activity Reengagement Model",
    "description": "WBC Digital Activity Reengagement Model",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIG_REENGAGEMENT",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc076",
    "parentId": "cc028",
    "name": "WBC Digital Event Card Reissue",
    "description": "To predict the likelihood of the customers who re-issue their own Westpac Consumer Credit Card/Debit card self service digital platform the month after the latency",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIGEVENT_CARD_REISSUE",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc077",
    "parentId": "cc028",
    "name": "WBC Digital Retention Model",
    "description": "WBC Digital Retention Model",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIGRETAIN_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc078",
    "parentId": "cc028",
    "name": "WBC Consumer Transaction Retention Model",
    "description": "To predict the likelihood that WBC consumer customers will close their Transaction accounts in three months",
    "table": "edp001_analytical_model_lov",
    "column": "W_TRAN_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc079",
    "parentId": "cc028",
    "name": "WBC External Refinance",
    "description": "This model predicts the likelihood that WBC consumer customers will refinance their mortgages to another bank.",
    "table": "edp001_analytical_model_lov",
    "column": "W_EXTREF_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc080",
    "parentId": "cc028",
    "name": "WBC First Party External Refinance",
    "description": "To predict WBC first party mortgage customers who are likely to externally refinance their mortages in the third month",
    "table": "edp001_analytical_model_lov",
    "column": "W_FIRSTPARTY_EXTREF_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc081",
    "parentId": "cc028",
    "name": "WBC Home Loan Redraw Model",
    "description": "This model predicts the likelihood of a WBC mortgage customer to make a redraw of greater than $5k.",
    "table": "edp001_analytical_model_lov",
    "column": "W_HL_REDRAW_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc082",
    "parentId": "cc028",
    "name": "WBC IPL External Refinance Model",
    "description": "To predict the likelihood an existing IPL mortgage customer refinance externally their loan in 3 months time.",
    "table": "edp001_analytical_model_lov",
    "column": "W_IPL_EXTREF_R_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc083",
    "parentId": "cc028",
    "name": "WBC OOHL External Refinance Model",
    "description": "To predict the likelihood an existing OOHL mortgage customer refinance externally their loan in 3 months time.",
    "table": "edp001_analytical_model_lov",
    "column": "W_OOHL_EXTREF_R_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc084",
    "parentId": "cc028",
    "name": "WBC SME Business Transaction/Overdraft retention",
    "description": "This model predicts the likelihood that WBC SME customers will close their Business Transaction or Business Overdraft in the second month.",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUSTRAN_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc085",
    "parentId": "cc028",
    "name": "WBC Esaver Retention Model",
    "description": "This model predicts the likelihood of a Westpac eSaver customer to close their accounts",
    "table": "edp001_analytical_model_lov",
    "column": "W_CON_ESAVER_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc086",
    "parentId": "cc028",
    "name": "WBC Term Deposit Retention",
    "description": "This model predicts the likelihood that WBC customers will close their Term Deposit without renewal",
    "table": "edp001_analytical_model_lov",
    "column": "W_TD_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc087",
    "parentId": "cc029",
    "name": "RRB Card Events Propensity Model on Card_Lost Stolen Event",
    "description": "Likelihood prediction of customers who currently own RRB Consumer/Business Visa Credit/Debit Card to get into card_lost_stolen card event in the month after latency.",
    "table": "edp001_analytical_model_lov",
    "column": "S_CARDEVENT_CARD_LOST_STOLEN",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc088",
    "parentId": "cc029",
    "name": "RRB CARD EVENT CARD ON HOLD",
    "description": "Likelihood prediction of customers who currently own RRB Consumer/Business Visa Credit/Debit Card to get into card_on_hold card event in the month after latency.",
    "table": "edp001_analytical_model_lov",
    "column": "S_CARDEVENT_CARD_ON_HOLD",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc089",
    "parentId": "cc029",
    "name": "SGB MyEDB Flipper Model",
    "description": "To predict customers who flip between myEDB and non-myEDB status twice in the next 12 months",
    "table": "edp001_analytical_model_lov",
    "column": "S_MYEDB_FLIPPER_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc090",
    "parentId": "cc029",
    "name": "SGB MyEDB Gain",
    "description": "To predict non-myEDB customers who are likely to upgrade to myEDB",
    "table": "edp001_analytical_model_lov",
    "column": "S_MYEDB_GAIN_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc091",
    "parentId": "cc029",
    "name": "WBC Customer Delinquency score",
    "description": "Logic: 1 - (1 - SCORE_1)*(1 - SCORE_2)*(1 - SCORE_3) (DECIMAL(7,6)) AS SCORE score_1 = score from HL delinquency modelscore_2 = score from CC delinquency modelscore_3 = score from PL delinquency model",
    "table": "edp001_analytical_model_lov",
    "column": "W_CUST_DELINQ",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc092",
    "parentId": "cc029",
    "name": "WBC Digital Rego Model",
    "description": "This model predicts the likelihood that a WBC customer who has not registered with Online Banking currently will register Online Banking in the second month",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIG_REGO_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc093",
    "parentId": "cc029",
    "name": "WBC Digital Event Card Lost/Stolen",
    "description": "This model predicts the likelihood that WBC customers use a digital channel to report their card lost or stolen.",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIGEVENT_CARD_LOST_STOLEN",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc094",
    "parentId": "cc029",
    "name": "WBC Digital Event Card On Hold",
    "description": "This model predicts the likelihood that WBC customers use a digital channel to put their card on hold.",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIGEVENT_CARD_ON_HOLD",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc095",
    "parentId": "cc029",
    "name": "WBC Digital Wallet Enrolment",
    "description": "to predict the likelihood of the customers enrol into digital wallet (Apple Pay)",
    "table": "edp001_analytical_model_lov",
    "column": "W_DIGITAL_WALLET_ENROLMENT",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc096",
    "parentId": "cc029",
    "name": "WBC MyEDB Flipper Model",
    "description": "To predict customers who flip between myEDB and non-myEDB status twice in the next 12 months.",
    "table": "edp001_analytical_model_lov",
    "column": "W_MYEDB_FLIPPER_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc097",
    "parentId": "cc029",
    "name": "WBC MyEDB Gain",
    "description": "To predict non-myEDB customers who are likely to upgrade to myEDB",
    "table": "edp001_analytical_model_lov",
    "column": "W_MYEDB_GAIN_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc098",
    "parentId": "cc029",
    "name": "WBC MyEDB Loss",
    "description": "To predict existing myEDB customers who are likely to downgrade to non-myEDB",
    "table": "edp001_analytical_model_lov",
    "column": "W_MYEDB_LOSS_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc099",
    "parentId": "cc029",
    "name": "SGB Credit Card Balance Transfer",
    "description": "This model predicts the likelihood that SGB customers will take balance transfer on their credit cards in the third month",
    "table": "edp001_analytical_model_lov",
    "column": "S_CCBT_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc100",
    "parentId": "cc029",
    "name": "WBC Home Loan Application Model",
    "description": "This model predicts the likelihood that a Westpac customers will apply for a Home Loan.",
    "table": "edp001_analytical_model_lov",
    "column": "W_HL_APP_DO",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc101",
    "parentId": "cc029",
    "name": "WBC HLS Investment property loan Model",
    "description": "This model predicts the likelihood that an existing mortgage customer taking up an IPL HL three months later",
    "table": "edp001_analytical_model_lov",
    "column": "W_HLS_IPL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc102",
    "parentId": "cc029",
    "name": "WBC HLS Owner Occupier Home loan Model",
    "description": "This model predicts the likelihood that an existing mortgage customer taking up an OOHL three months later",
    "table": "edp001_analytical_model_lov",
    "column": "W_HLS_OOHL_X",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc103",
    "parentId": "cc029",
    "name": "WBC Business Recommendation",
    "description": "This model predicts the likelihood that a WBC SME customer will take up a Buisiness product",
    "table": "edp001_analytical_model_lov",
    "column": "W_BUS_PROD_REC",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc104",
    "parentId": "cc029",
    "name": "WBC SME Business Lending Top up model",
    "description": "This model predicts the likelihood of a WBC SME customer will top up Business lending loan products by $50,000 or more",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUS_LEND_TUP",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc105",
    "parentId": "cc029",
    "name": "WBC Unsecured PL Approval",
    "description": "This model predicts the likelihood that a WBC consumer customer will be approved for a UPL",
    "table": "edp001_analytical_model_lov",
    "column": "W_UPL_APPROVAL",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc106",
    "parentId": "cc008",
    "name": "Income",
    "description": "Income related attributes",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc107",
    "parentId": "cc008",
    "name": "Expense",
    "description": "Expense related attributes",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc108",
    "parentId": "cc009",
    "name": "Expense",
    "description": "Expense related attributes",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc109",
    "parentId": "cc106",
    "name": "Income in Last 12 Months",
    "description": "Income related attributes for last 12 months",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc110",
    "parentId": "cc106",
    "name": "Income in Last 1 Month",
    "description": "Income related attributes for last 1 month",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc111",
    "parentId": "cc107",
    "name": "Expense in Last 12 Months",
    "description": "Expense related attributes for last 12 months",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc112",
    "parentId": "cc107",
    "name": "Expense in Last 1 Month",
    "description": "Expense related attributes for last 1 month",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc113",
    "parentId": "cc108",
    "name": "Expense in Last 12 Months",
    "description": "Expense related attributes for last 12 months",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc114",
    "parentId": "cc108",
    "name": "Expense in Last 1 Month",
    "description": "Expense related attributes for last 1 month",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc115",
    "parentId": "cc109",
    "name": "Overall",
    "description": "Overall income attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "income_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc116",
    "parentId": "cc109",
    "name": "Salary",
    "description": "Salary income attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "income_slry_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc117",
    "parentId": "cc109",
    "name": "Rental",
    "description": "Rental income attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "income_rentl_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc118",
    "parentId": "cc109",
    "name": "Government Payments",
    "description": "Government Payments income attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "income_govt_paymt_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc119",
    "parentId": "cc109",
    "name": "Other",
    "description": "Other income attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "income_othr_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc120",
    "parentId": "cc110",
    "name": "Overall",
    "description": "Overall income attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "income_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc121",
    "parentId": "cc110",
    "name": "Salary",
    "description": "Salary income attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "income_slry_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc122",
    "parentId": "cc110",
    "name": "Rental",
    "description": "Rental income attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "income_rentl_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc123",
    "parentId": "cc110",
    "name": "Government Payments",
    "description": "Government Payments income attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "income_govt_paymt_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc124",
    "parentId": "cc110",
    "name": "Other",
    "description": "Other income attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "income_othr_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc125",
    "parentId": "cc111",
    "name": "Overall",
    "description": "Overall expense attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "expen_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc126",
    "parentId": "cc111",
    "name": "Basic",
    "description": "Basic expense attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "expen_basic_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc127",
    "parentId": "cc111",
    "name": "Fixed",
    "description": "Fixed expense attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "expen_fixed_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc128",
    "parentId": "cc112",
    "name": "Overall",
    "description": "Overall expense attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "expen_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc129",
    "parentId": "cc112",
    "name": "Basic",
    "description": "Basic expense attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "expen_basic_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc130",
    "parentId": "cc112",
    "name": "Fixed",
    "description": "Fixed expense attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "expen_fixed_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc131",
    "parentId": "cc113",
    "name": "Mortgage",
    "description": "Mortgage product related attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "expen_mortg_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc132",
    "parentId": "cc113",
    "name": "Credit Card",
    "description": "Credit Card expense attribute for last 12 months",
    "table": "edp001_cust_fin_profl",
    "column": "expen_cr_card_lst_12mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc133",
    "parentId": "cc114",
    "name": "Mortgage",
    "description": "Mortgage product related attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "expen_mortg_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc134",
    "parentId": "cc114",
    "name": "Credit Card",
    "description": "Credit Card expense attribute for last 1 month",
    "table": "edp001_cust_fin_profl",
    "column": "expen_cr_card_lst_1mth_amt",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc135",
    "parentId": "cc011",
    "name": "Predictive Insights",
    "description": "AI/ML Model Scores",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc136",
    "parentId": "cc135",
    "name": "Mortgage",
    "description": "Models applicable to Mortgage",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc137",
    "parentId": "cc135",
    "name": "Business Lending",
    "description": "Models applicable to Business Lending",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc138",
    "parentId": "cc135",
    "name": "Everyday Banking",
    "description": "Models applicable to Everyday Banking",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc139",
    "parentId": "cc136",
    "name": "SGB Home Loan Delinqunency Model",
    "description": "This model predicts the likelihood that a SGB Home Loan customer will be delinquent in the third month.",
    "table": "edp001_analytical_model_lov",
    "column": "S_HL_DELINQ",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc140",
    "parentId": "cc136",
    "name": "SGB Home Loan Redraw activation Model",
    "description": "This model predicts the likelihood of a SGB Home Loan customer to active or register for Redraw",
    "table": "edp001_analytical_model_lov",
    "column": "S_HL_REDRAW_ACTIVATE_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc141",
    "parentId": "cc136",
    "name": "SGB Home Loan Redraw Model",
    "description": "This model predicts the likelihood of a SGB Home Loan customer to make a redraw of greater than $3000.",
    "table": "edp001_analytical_model_lov",
    "column": "S_HL_REDRAW_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc142",
    "parentId": "cc136",
    "name": "WBC Home Loan Delinquency Model",
    "description": "This model predicts the likelihood that a WBC Home Loan customer will be delinquent in the third month",
    "table": "edp001_analytical_model_lov",
    "column": "W_HL_DELINQ",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc143",
    "parentId": "cc136",
    "name": "WBC IPL Mortgage Credit Limit Top Up model",
    "description": "This model predicts the likelihood of Investment Property Loan (IPL) Mortgage customers will top up their credit limit amount by $20,000 or more.",
    "table": "edp001_analytical_model_lov",
    "column": "W_IPL_CLTU_R_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc144",
    "parentId": "cc136",
    "name": "WBC OOHL Mortgage Credit Limit Top up Model",
    "description": "This model predicts the likelihood of Owner Occupied Home Loans (OOHL) Mortgage customers will top up their credit limit amount by $20,000 or more",
    "table": "edp001_analytical_model_lov",
    "column": "W_OOHL_CLTU_R_V2",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc145",
    "parentId": "cc137",
    "name": "SGB SME Business Transaction Hard & Soft Closure Retention Model",
    "description": "SGB SME Business Transaction Hard & Soft Closure Retention Model",
    "table": "edp001_analytical_model_lov",
    "column": "S_BUSTRAN_HSCL_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc146",
    "parentId": "cc137",
    "name": "SGB SME Business Transaction /OD Retention",
    "description": "SGB SME Business Transaction /OD Retention",
    "table": "edp001_analytical_model_lov",
    "column": "S_SME_BUS_TRAN_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc147",
    "parentId": "cc137",
    "name": "WBC SME Business Transaction/Overdraft Retention",
    "description": "This model predicts the likelihood that WBC SME customers will close their Business Transaction or Business Overdraft in the second month.",
    "table": "edp001_analytical_model_lov",
    "column": "W_SME_BUSTRAN_XS",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc148",
    "parentId": "cc138",
    "name": "SGB Transaction Account Closure Model",
    "description": "SGB Transaction Account Closure Model",
    "table": "edp001_analytical_model_lov",
    "column": "S_TRAN_CLOSED_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc149",
    "parentId": "cc138",
    "name": "SGB Transaction Account Dormancy Model",
    "description": "SGB Transaction Account Dormancy Model",
    "table": "edp001_analytical_model_lov",
    "column": "S_TRAN_DORMANT_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc150",
    "parentId": "cc138",
    "name": "SGB Transaction Account Retention",
    "description": "SGB Transaction Account Retention",
    "table": "edp001_analytical_model_lov",
    "column": "S_TRAN_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc151",
    "parentId": "cc138",
    "name": "WBC Consumer Transaction Choice Retention",
    "description": "WBC Consumer Transaction Choice Retention",
    "table": "edp001_analytical_model_lov",
    "column": "W_CHOICE_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc152",
    "parentId": "cc138",
    "name": "SBG Consumer Transaction/Savings Accounts Estatement Opt-In Model",
    "description": "SBG Consumer Transaction/Savings Accounts Estatement Opt-In Model",
    "table": "edp001_analytical_model_lov",
    "column": "S_CON_TRAN_SAV_ESTATEMENT_O",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc153",
    "parentId": "cc138",
    "name": "WBC Esaver Rentention Model",
    "description": "WBC Esaver Rentention Model",
    "table": "edp001_analytical_model_lov",
    "column": "W_ESAV_CONS_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc154",
    "parentId": "cc138",
    "name": "WBC Reward Saver Retention Model",
    "description": "This model predicts the likelihood of Westpac Reward Saver customers to close their accounts in the third month.",
    "table": "edp001_analytical_model_lov",
    "column": "W_RSAV_CONS_R",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc155",
    "parentId": "cc138",
    "name": "WBC Consumer Transaction Saving Estatement Opt-in model single acct holder",
    "description": "This model predict the likelihood of the customers (Single Account Holder) who currently own Consumer Transaction/Savings to subscribe to e-statement",
    "table": "edp001_analytical_model_lov",
    "column": "W_CON_TRAN_SAV_ESTATE_O",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc156",
    "parentId": "cc012",
    "name": "Collections",
    "description": "Collections related insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc157",
    "parentId": "cc013",
    "name": "Mortgage",
    "description": "Mortgage product related insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc158",
    "parentId": "cc156",
    "name": "Active Collections",
    "description": "Insight for Active Collections",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc159",
    "parentId": "cc156",
    "name": "Collections Count",
    "description": "Insight for Collections Count",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc160",
    "parentId": "cc157",
    "name": "Collections Flag",
    "description": "Flag for Collections",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc161",
    "parentId": "cc157",
    "name": "Hardship Indicator",
    "description": "Indicator for Hardship",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc162",
    "parentId": "cc158",
    "name": "Indicator for Active Collection",
    "description": "Flag for Active Collection",
    "table": "edp001_cust_insight, where cust_insight_type_cd = 'COLLECTIONS_ACTIVE'",
    "column": "cust_insight_val",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc163",
    "parentId": "cc159",
    "name": "Total Number of Collections Done",
    "description": "Total count of Collections",
    "table": "edp001_cust_insight, where cust_insight_type_cd = 'COLL_AGG_TOT_COUNT'",
    "column": "cust_insight_val",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc164",
    "parentId": "cc160",
    "name": "Active Collection in Mortgage",
    "description": "Flag for Active Collection in Mortgage",
    "table": "edp001_cust_insight, where cust_insight_type_cd = 'COLLECTIONS_MRTG'",
    "column": "cust_insight_val",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc165",
    "parentId": "cc161",
    "name": "Current Hardship Category",
    "description": "Flag for Hardship in Mortgage",
    "table": "edp001_cust_insight, where cust_insight_type_cd = 'HARDSP_IND_MRTG'",
    "column": "cust_insight_val",
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc166",
    "parentId": "cc011",
    "name": "Product Application Insights",
    "description": "Application level insights",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc167",
    "parentId": "cc166",
    "name": "Mortgage",
    "description": "Application level insights for Mortgage",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc168",
    "parentId": "cc166",
    "name": "Business Lending",
    "description": "Application level insights for Business Lending",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc200",
    "parentId": "cc001",
    "name": "Value",
    "description": "Customer segmentation and Customer Lifetime Value (CLV) scores that help identify high-value customers and inform prioritisation across LOBs.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc201",
    "parentId": "cc200",
    "name": "Customer Segmentation",
    "description": "Segmentation of customers by value, behaviour, and lifecycle stage.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc202",
    "parentId": "cc200",
    "name": "Customer CLV",
    "description": "Customer Lifetime Value scoring for portfolio prioritisation.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc210",
    "parentId": "cc001",
    "name": "Needs",
    "description": "What each customer actually needs from Westpac, spanning financial products, services, life events, and engagement preferences.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc211",
    "parentId": "cc210",
    "name": "Financial Product",
    "description": "Customer needs for financial products.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc212",
    "parentId": "cc210",
    "name": "Service & Non-financial Product",
    "description": "Customer needs for services and non-financial products.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc213",
    "parentId": "cc210",
    "name": "Insight & Assistance",
    "description": "Customer needs for insights and assistance.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc214",
    "parentId": "cc210",
    "name": "Life Event & Life Stage",
    "description": "Customer needs driven by life events and lifecycle stages.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc215",
    "parentId": "cc210",
    "name": "Engagement",
    "description": "Customer engagement preferences and patterns.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc220",
    "parentId": "cc001",
    "name": "Well Being",
    "description": "Indicators of customer financial health and vulnerability, enabling proactive support and responsible lending decisions.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc221",
    "parentId": "cc220",
    "name": "Wellbeing Score",
    "description": "Overall financial wellbeing score for each customer.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc222",
    "parentId": "cc220",
    "name": "Hardship Indicators",
    "description": "Indicators of financial hardship and vulnerability.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc223",
    "parentId": "cc220",
    "name": "Collections Indicators",
    "description": "Indicators related to collections activity.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc224",
    "parentId": "cc220",
    "name": "Financial Wellbeing Score",
    "description": "Detailed financial wellbeing scoring model.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc230",
    "parentId": "cc001",
    "name": "Relationships",
    "description": "How each customer connects to people, products, branches, businesses, employers, and events across the Westpac group.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc231",
    "parentId": "cc230",
    "name": "People & Product",
    "description": "Customer relationships to people and products.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc232",
    "parentId": "cc230",
    "name": "Branch & Business",
    "description": "Customer relationships to branches and businesses.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc233",
    "parentId": "cc230",
    "name": "Employer & Events",
    "description": "Customer relationships to employers and events.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc240",
    "parentId": "cc001",
    "name": "Preference",
    "description": "How each customer prefers to interact with Westpac, from channel and product preferences to time-of-day and rewards behaviour.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc241",
    "parentId": "cc240",
    "name": "Channel Preference",
    "description": "Preferred interaction channels for each customer.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc242",
    "parentId": "cc240",
    "name": "Merchant & Product Preference",
    "description": "Merchant and product preferences based on transaction patterns.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc243",
    "parentId": "cc240",
    "name": "Time of Day Preference",
    "description": "Preferred times for customer interactions and transactions.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc244",
    "parentId": "cc240",
    "name": "Rewards Preference",
    "description": "Customer preferences for rewards and loyalty programmes.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc250",
    "parentId": "cc001",
    "name": "Behaviour",
    "description": "Behavioural segments, statistics, and indicators that reveal how customers actually use their accounts and engage with Westpac services.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc251",
    "parentId": "cc250",
    "name": "Behaviour Segments",
    "description": "Customer behavioural segmentation models.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc252",
    "parentId": "cc250",
    "name": "Behaviour Statistics",
    "description": "Statistical measures of customer behaviour patterns.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "cc253",
    "parentId": "cc250",
    "name": "Behaviour Indicators",
    "description": "Behavioural indicators for customer engagement and activity.",
    "status": "backlog",
    "table": null,
    "column": null,
    "ddo": "Consumer CDO"
  }
];

const interactionsData = [
  {
    "id": "ci001",
    "parentId": null,
    "name": "Customer Interaction",
    "description": "Customer Interactions provides a consolidated view of all channel interactions that a customer has with the bank, enabling many lines of business to derive valuable customer insights and features to support assisted and unassisted customer interactions. ",
    "table": "edp006_cust_interctn",
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci002",
    "parentId": "ci001",
    "name": "Branch Interaction",
    "description": "Information about the branch itself, as well as tracking the transactions and service events occurring at a branch.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci003",
    "parentId": "ci001",
    "name": "CRM Interaction",
    "description": "Upcoming banker appointments, completed banker appointments, and outcomes. Capability ready in CI, but currently no consumers.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci004",
    "parentId": "ci001",
    "name": "Digital Interaction",
    "description": "Capture all customer interactions made through digital channels. This includes websites, online banking, mobile apps, third party ecosystems, chat and messaging platform, voice assistants, open banking.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci005",
    "parentId": "ci002",
    "name": "Withdrawals",
    "description": "The act of taking money out of a bank account. This can be done through various means.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci006",
    "parentId": "ci002",
    "name": "Deposits",
    "description": "This refers to put money into a bank account. Deposit can be made through various means.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci007",
    "parentId": "ci002",
    "name": "Transfers",
    "description": "The moment of funds from one account to another, which can be within the same bank or between different banks. It can be domestic or international.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci008",
    "parentId": "ci002",
    "name": "Foreign Exchange",
    "description": "The proces of converting one currency into another. This can be done for the purposes like travel, trade or investment.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci009",
    "parentId": "ci002",
    "name": "Electronic Journal",
    "description": "A digital record of all transactions processed by an electronic system such as ATM. This journal logs details like date, time, transaction type and amount.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci010",
    "parentId": "ci003",
    "name": "Contact",
    "description": "Interaction between customers and the bank for inquiries, support, or transactions.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci011",
    "parentId": "ci003",
    "name": "Follow-up",
    "description": "Communication or action to address or continue a previous interaction or transaction.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci012",
    "parentId": "ci004",
    "name": "Customer Digital Service Interactions",
    "description": "Customer interactions using digital bank services.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci013",
    "parentId": "ci004",
    "name": "Customer Website Navigations",
    "description": "User-friendly website navigation for easy access to services.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci014",
    "parentId": "ci005",
    "name": "Express Withdrawals",
    "description": "Fast and convenient cash withdrawal services.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci015",
    "parentId": "ci005",
    "name": "Cheque Redeeming",
    "description": "Cashing or clearing a cheque or converting a cheque into cash or transferring the cheque amount to the depositor's account.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci016",
    "parentId": "ci005",
    "name": "Account Closures",
    "description": "Terminating a customer's account and settling any outstanding balances.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci017",
    "parentId": "ci005",
    "name": "Prepayment Enquiries",
    "description": "Prepayment enquiries in banking refer to requests or inquiries regarding the early repayment of loans or credit facilities.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci018",
    "parentId": "ci017",
    "name": "Partial Prepayment withdrawls",
    "description": "Partially paying off a loan before its maturity date.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci019",
    "parentId": "ci006",
    "name": "Express /Fast Deposits",
    "description": "This enable quick and efficient depositing of funds into an account.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci020",
    "parentId": "ci006",
    "name": "Charity Donations Deposits",
    "description": "Receiving and crediting funds donated to charitable organizations or causes.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci021",
    "parentId": "ci006",
    "name": "Cheque Deposits",
    "description": "Depositing a cheque into a bank account for processing and clearing.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci022",
    "parentId": "ci006",
    "name": "Account Deposits",
    "description": "Adding money into a bank account, typically through cash, cheque, or electronic transfer.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci023",
    "parentId": "ci006",
    "name": "Deposit Transactions",
    "description": "Deposit transactions in banking encompass any action where funds are added to a bank account, including cash deposits, cheque deposits, and electronic transfers.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci024",
    "parentId": "ci006",
    "name": "School Deposits",
    "description": "Payments made to educational institutions, such as fees, donations, or other financial transactions related to school activities.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci025",
    "parentId": "ci021",
    "name": "Online Cheque Deposits",
    "description": "Depositing a cheque using a bank's mobile app or website.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci026",
    "parentId": "ci022",
    "name": "Credit to Other Bank",
    "description": "Transferring funds from an account in one bank to an account in a different bank.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci027",
    "parentId": "ci023",
    "name": "Pay/Save Deposits",
    "description": "Allows customers to make deposits into their accounts for immediate use or savings purposes.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci028",
    "parentId": "ci007",
    "name": "Funds Transfer",
    "description": "Moving money from one account to another, either within the same bank or between different banks.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci029",
    "parentId": "ci007",
    "name": "Ledger Transfers",
    "description": "Moving money between different accounts within the same bank.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci030",
    "parentId": "ci007",
    "name": "Charity Transfer",
    "description": "Internal movement of funds between different accounts within the same bank or different.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci031",
    "parentId": "ci007",
    "name": "Recieve Transfer",
    "description": "Process of accepting money sent to an account from another account.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci032",
    "parentId": "ci007",
    "name": "Initiate Transfer",
    "description": "Sending money from one account to another.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci033",
    "parentId": "ci028",
    "name": "Cash Transfer",
    "description": "Physical movement of money from one location to another, often involving the withdrawal and deposit of cash.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci034",
    "parentId": "ci029",
    "name": "General Ledger Transfer",
    "description": "Moving funds between accounts recorded in a bank's general ledger for accounting purposes.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci035",
    "parentId": "ci029",
    "name": "Head Office GL Transfer",
    "description": "Movement of funds between accounts within the general ledger at the bank's head office.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci036",
    "parentId": "ci008",
    "name": "Cheque Exchange",
    "description": "Swapping cheques between parties, often for the purpose of clearing or settling payments.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci037",
    "parentId": "ci008",
    "name": "Overseas Fx",
    "description": "Overseas FX in refers to foreign exchange transactions involving currencies from different countries.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci038",
    "parentId": "ci008",
    "name": "Notes",
    "description": "Paper currency issued by a bank or government, commonly known as banknotes.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci039",
    "parentId": "ci008",
    "name": "FX Transactions",
    "description": "Exchange of one currency for another in the foreign exchange market.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci040",
    "parentId": "ci036",
    "name": "FX Cheque Collection",
    "description": "Collecting and processing cheques denominated in foreign currencies.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci041",
    "parentId": "ci036",
    "name": "FX Cheque Negotiation",
    "description": "Buying or selling foreign currency cheques at agreed-upon exchange rates.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci042",
    "parentId": "ci036",
    "name": "Traveler's Cheque",
    "description": "Pre-printed, fixed-amount cheque used as a secure form of payment while traveling, typically replaceable if lost or stolen.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci043",
    "parentId": "ci036",
    "name": "Bank Cheque",
    "description": "Cheque issued by a bank, guaranteeing payment from its own funds.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci044",
    "parentId": "ci043",
    "name": "Cheque Cancel",
    "description": "Customer requests for cheque cancellation.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci045",
    "parentId": "ci043",
    "name": "Cheque Replace",
    "description": "Customer requests for cheque replacement",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci046",
    "parentId": "ci037",
    "name": "Overseas Draft",
    "description": "Payment instrument issued by a bank for transferring money to a foreign country.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci047",
    "parentId": "ci037",
    "name": "Overseas Telegraphic Transfer",
    "description": "Electronic transfer of funds to a bank account in another country.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci048",
    "parentId": "ci038",
    "name": "FX Notes",
    "description": "Physical currency notes of foreign countries.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci049",
    "parentId": "ci038",
    "name": "Surplus Current Notes",
    "description": "Excess currency notes that are currently in circulation beyond the required amount.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci050",
    "parentId": "ci039",
    "name": "BuyFx(Purchasing Foreign Currency)",
    "description": "Exchanging local currency for foreign currency at an agreed-upon exchange rate.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci051",
    "parentId": "ci039",
    "name": "Sell Foreign currency",
    "description": "Exchanging foreign currency for local currency at an agreed rate.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci052",
    "parentId": "ci039",
    "name": "Exchange Funds",
    "description": "Converting one form of currency or asset into another.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci053",
    "parentId": "ci009",
    "name": "Transaction reversals",
    "description": "Undoing or canceling a previously completed transaction.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci054",
    "parentId": "ci010",
    "name": "Customer Appointment",
    "description": "Scheduled meeting for discussing financal matters.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci055",
    "parentId": "ci010",
    "name": "Proactive Contacts",
    "description": "Initiating communication with customers to offer assistance or information.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci056",
    "parentId": "ci010",
    "name": "Service Related Calls",
    "description": "Calls to assist with banking needs.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci057",
    "parentId": "ci011",
    "name": "Strike Off",
    "description": "Removing a company from active status, usually due to closure or liquidation.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci058",
    "parentId": "ci011",
    "name": "Deregistered Company",
    "description": "A company that has been officially removed from the register of active businesses.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci059",
    "parentId": "ci012",
    "name": "Security and Authentications",
    "description": "Ensuring safety and verifying identities for secure transactions.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci060",
    "parentId": "ci059",
    "name": "Authentication",
    "description": "Verifying a user's identity for transactions or access.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci061",
    "parentId": "ci059",
    "name": "Validation",
    "description": "When customer validates requirements/expectations from the product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci062",
    "parentId": "ci059",
    "name": "Security Reset",
    "description": "Customer completes security reset such as security question update etc.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci063",
    "parentId": "ci059",
    "name": "Warning",
    "description": "When customer is warned about an action.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci064",
    "parentId": "ci060",
    "name": "Identity Authentication",
    "description": "Customer completes identity authentication.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci065",
    "parentId": "ci060",
    "name": "Phone Banking Authentication",
    "description": "Customer completes phone banking authentication.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci066",
    "parentId": "ci060",
    "name": "Mobile App Authentication",
    "description": "Customer completes mobile app authentication.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci067",
    "parentId": "ci061",
    "name": "Card Validation",
    "description": "Customer validates currency card.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci068",
    "parentId": "ci061",
    "name": "Foreign Residency Validation",
    "description": "Customer is validated for foreign residenecy.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci069",
    "parentId": "ci063",
    "name": "Offensive language Warning",
    "description": "Customer recieves warning for offensive language.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci070",
    "parentId": "ci012",
    "name": "Account Management",
    "description": "Handling and overseeing customer accounts, transactions, and services.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci071",
    "parentId": "ci070",
    "name": "Setup",
    "description": "Customer setups is routing process.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci072",
    "parentId": "ci070",
    "name": "Registration",
    "description": "When customer registers itself on the portal.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci073",
    "parentId": "ci070",
    "name": "View",
    "description": "When customer views any service.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci074",
    "parentId": "ci070",
    "name": "Update",
    "description": "When customer updated any details or service.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci075",
    "parentId": "ci070",
    "name": "Delete",
    "description": "When customer delets any payment/process/service.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci076",
    "parentId": "ci071",
    "name": "Account Setup",
    "description": "Customer sets up account.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci077",
    "parentId": "ci071",
    "name": "Payment Setup",
    "description": "Customer sets up payment.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci078",
    "parentId": "ci071",
    "name": "Third Party Setups",
    "description": "Customer sets up third party account.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci079",
    "parentId": "ci072",
    "name": "Account Regsitration",
    "description": "Customer completes/performs account registration.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci080",
    "parentId": "ci072",
    "name": "Card Registration",
    "description": "Customer registers the card.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci081",
    "parentId": "ci072",
    "name": "Pay to Mobile Registration",
    "description": "Customer registers for pay to mobile.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci082",
    "parentId": "ci072",
    "name": "Quick Zone Registration",
    "description": "Customer registers for quick zone.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci083",
    "parentId": "ci073",
    "name": "Account View",
    "description": "Customer view account details.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci084",
    "parentId": "ci073",
    "name": "Message View",
    "description": "Customer view messages.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci085",
    "parentId": "ci073",
    "name": "Insurance Policy View",
    "description": "Customer view insurance policy.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci086",
    "parentId": "ci074",
    "name": "Account Updates",
    "description": "When customer updated contact details.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci087",
    "parentId": "ci074",
    "name": "Contact Updates",
    "description": "When customer updates contact details.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_1_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci088",
    "parentId": "ci074",
    "name": "New Offers Updates",
    "description": "When customer updates news offers preference.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci089",
    "parentId": "ci087",
    "name": "Email Updates",
    "description": "When Customer Updates the Email.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci090",
    "parentId": "ci087",
    "name": "Address Update",
    "description": "When Customer Updates the Address.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci091",
    "parentId": "ci087",
    "name": "Phone Update",
    "description": "When Customer Updates the number.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci092",
    "parentId": "ci088",
    "name": "Email News Offers",
    "description": "Customer Receives new offers Via Email.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci093",
    "parentId": "ci088",
    "name": "SMS Offers",
    "description": "Customer Receives new offers Via SMS.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci094",
    "parentId": "ci088",
    "name": "Phone News Offers",
    "description": "Customer Receives new offers Via Phone.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci095",
    "parentId": "ci075",
    "name": "Account Deletion",
    "description": "Customer deletes favourite transaction from the account.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci096",
    "parentId": "ci075",
    "name": "Message Deletion",
    "description": "When Messgaes are deleted from Message centre.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_3_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci097",
    "parentId": "ci075",
    "name": "BPAY Service Deletion",
    "description": "Bpay service is deleted.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci098",
    "parentId": "ci012",
    "name": "Transaction Management",
    "description": "Financial transactions, ensuring accuracy and security.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci099",
    "parentId": "ci098",
    "name": "Cancellation",
    "description": "Customer requetsing a cancellation of financial service/product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci100",
    "parentId": "ci098",
    "name": "Dispute",
    "description": "Customer raising an issue with financial service/product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci101",
    "parentId": "ci098",
    "name": "Limit Update",
    "description": "When customer is changing limits on the financial service/product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci102",
    "parentId": "ci098",
    "name": "Lock",
    "description": "When customer is locking/unlocking a card/payment.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci103",
    "parentId": "ci099",
    "name": "Cheque Cancellations",
    "description": "Bank Cheque is cancelled.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci104",
    "parentId": "ci099",
    "name": "Cardless Cash Cancellations",
    "description": "Cardless Cash Cancelled by Admin.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci105",
    "parentId": "ci100",
    "name": "Card Dispute",
    "description": "Customer reports card transaction disputes.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci106",
    "parentId": "ci100",
    "name": "Wallet Disputes",
    "description": "Customer reports disputed wallet transaction.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci107",
    "parentId": "ci105",
    "name": "Credit Card Disputes",
    "description": "Disputes related to Credit Card.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci108",
    "parentId": "ci101",
    "name": "Account Limit Update",
    "description": "Customer updates account limit.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci109",
    "parentId": "ci101",
    "name": "Credit Card Limit Update",
    "description": "Customer updated credit card limit.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci110",
    "parentId": "ci102",
    "name": "Card Lock",
    "description": "Customer locks/unlocks card.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci111",
    "parentId": "ci012",
    "name": "Financial Activities",
    "description": "Operations involving money management, transactions, and services.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci112",
    "parentId": "ci111",
    "name": "Payment",
    "description": "Customer performs a action related to payment.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci113",
    "parentId": "ci111",
    "name": "Schedule",
    "description": "When customer schedules a payment/process.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci114",
    "parentId": "ci111",
    "name": "Cross Sell",
    "description": "when customer is asked about complementry products.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci115",
    "parentId": "ci111",
    "name": "Renewal",
    "description": "When customer is renewing a product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci116",
    "parentId": "ci112",
    "name": "Account Payment",
    "description": "Customer maintains periodic payment.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci117",
    "parentId": "ci112",
    "name": "Third Party Payment",
    "description": "Customer pays to Third Party.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci118",
    "parentId": "ci112",
    "name": "Pay to Mobile",
    "description": "Customer view pay to mobile.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci119",
    "parentId": "ci112",
    "name": "Home Loan Redraw",
    "description": "Customer redraws on home loan.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci120",
    "parentId": "ci113",
    "name": "Schedule Additions/Deletions",
    "description": "Customer adds/removes schedule.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci121",
    "parentId": "ci113",
    "name": "Schedule Inquireies",
    "description": "Customer inquires about schedule.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci122",
    "parentId": "ci113",
    "name": "Change Scheduled",
    "description": "Customer Changes Schedule.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci123",
    "parentId": "ci114",
    "name": "Marketing Cross Sell",
    "description": "Customer is asked about complementry products.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci124",
    "parentId": "ci115",
    "name": "Term Deposit Renewal",
    "description": "Customer reviews term deposit renewal.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci125",
    "parentId": "ci012",
    "name": "Communication",
    "description": "Exchange of information between customers and the bank regarding services, transactions, and inquiries.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci126",
    "parentId": "ci125",
    "name": "Notification",
    "description": "When customer receives a notification.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci127",
    "parentId": "ci125",
    "name": "Chat",
    "description": "When customer wanst to chat with Bank.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci128",
    "parentId": "ci125",
    "name": "Report",
    "description": "When customer wants to report something.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci129",
    "parentId": "ci125",
    "name": "Request",
    "description": "When Customer raises the request.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci130",
    "parentId": "ci125",
    "name": "Statement",
    "description": "Customer navigates to statement settings.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci131",
    "parentId": "ci126",
    "name": "Balance Transfer Notifications",
    "description": "Customer initiates Balance transfer.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci132",
    "parentId": "ci126",
    "name": "Card Related Notifications",
    "description": "Customer received Card related notifications.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci133",
    "parentId": "ci126",
    "name": "Message Notifiactions",
    "description": "Customer recieves automated notification.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci134",
    "parentId": "ci127",
    "name": "Start/Resume/End Chats",
    "description": "Customer start/Resume/End Chats.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci135",
    "parentId": "ci128",
    "name": "Stolen Card Reports",
    "description": "Customer reports stolen card.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci136",
    "parentId": "ci129",
    "name": "Cheque Request",
    "description": "Customer requests bank Cheque.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci137",
    "parentId": "ci129",
    "name": "BPAY Service Request",
    "description": "Customer registers/de-registers for Bpay Servicing.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci138",
    "parentId": "ci129",
    "name": "Lending related Request",
    "description": "Customer raises a request for margin lending.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci139",
    "parentId": "ci129",
    "name": "Pay to Mobile Request",
    "description": "Customer requests pay to mobile.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci140",
    "parentId": "ci130",
    "name": "Account Statement",
    "description": "Customer Requests account statement.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci141",
    "parentId": "ci130",
    "name": "Credit Card Statement",
    "description": "Customer's credit card statement preference.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci142",
    "parentId": "ci130",
    "name": "Paper Statement",
    "description": "Customer opted for Paper statement.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci143",
    "parentId": "ci013",
    "name": "Contact-US Navigations",
    "description": "Easy access to contact information and customer service options.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci144",
    "parentId": "ci013",
    "name": "Calculator Navigations",
    "description": "Interface for using financial calculators.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci145",
    "parentId": "ci013",
    "name": "Product Selector",
    "description": "Customers to choose financial products based on their needs and preferences.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci146",
    "parentId": "ci013",
    "name": "Branch Navigation",
    "description": "Facilitating easy location and navigation of physical bank branches.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci147",
    "parentId": "ci144",
    "name": "Home Loan Calculator",
    "description": "Customer use home loan calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci148",
    "parentId": "ci147",
    "name": "Navigated to Repayment Calculator",
    "description": "Customer used Repayment calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci149",
    "parentId": "ci147",
    "name": "Navigated to Borrowing Power Calculator",
    "description": "Customer used Borrowing power calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci150",
    "parentId": "ci147",
    "name": "Navigated to Principal Interest Rates Calculator",
    "description": "Customer used Principal Interest rates calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci151",
    "parentId": "ci147",
    "name": "Navigated to Home Equity Calculator",
    "description": "Customer used Home Equity calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci152",
    "parentId": "ci147",
    "name": "Navigated to Split Loan Calculator",
    "description": "Customer used Split loan calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci153",
    "parentId": "ci147",
    "name": "Navigated to offset Calculator",
    "description": "Customer used offset calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci154",
    "parentId": "ci147",
    "name": "Navigated to Home Loan Refinance Calcualtor",
    "description": "Customer used Home loan refinance calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci155",
    "parentId": "ci147",
    "name": "Navigated to Home Loan Living Expense Calcualtor",
    "description": "Customer used Home loan living expense calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci156",
    "parentId": "ci144",
    "name": "Personal Loan calculator",
    "description": "Customer uses the Personal Loan calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci157",
    "parentId": "ci156",
    "name": "Navigated to Personal Loan calculator",
    "description": "Customer used personal loan calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci158",
    "parentId": "ci156",
    "name": "Navigated to Personal Loan borrowing power calculator",
    "description": "Customer used personal loan borrowing power calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci159",
    "parentId": "ci156",
    "name": "Navigated to Personal Loan repayment calculator",
    "description": "Customer used personal loan repayment calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci160",
    "parentId": "ci156",
    "name": "Navigated to Personal Car Loan calculator",
    "description": "Customer used personal car loan calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci161",
    "parentId": "ci144",
    "name": "Credit Card Calculator",
    "description": "Customer uses the Credit Card calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci162",
    "parentId": "ci161",
    "name": "Navigated to Credit Card Calculator",
    "description": "Customer used Credit Card calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci163",
    "parentId": "ci161",
    "name": "Navigated to Credit Card Rates Calculator",
    "description": "Customer used Credit Card rates calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci164",
    "parentId": "ci161",
    "name": "Navigated to Credit Card Repayment Calculator",
    "description": "Customer Uses the Credit Card Repayment calculator.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci165",
    "parentId": "ci145",
    "name": "Credit Card Product Selector",
    "description": "Customer checks out the credit card eligibility.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci166",
    "parentId": "ci145",
    "name": "Deposit Product Selector",
    "description": "Customer checks out deposit related information.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_4_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci167",
    "parentId": "ci145",
    "name": "Personal Loan Product Selector",
    "description": "Customer checks out personal loand product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci168",
    "parentId": "ci145",
    "name": "Business Loan Product Selector",
    "description": "Customer checks out business loan product.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci169",
    "parentId": "ci146",
    "name": "Branch Navigation from the main page",
    "description": "Customer searches for Branch.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci170",
    "parentId": "ci146",
    "name": "Branch Navigation after Product Selector",
    "description": "Customer search for Branch post product selection.",
    "table": "edp006_cust_interctn",
    "column": "cust_interctn_lvl_2_subtype_cd",
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci100",
    "parentId": "ci001",
    "name": "ATM Interaction",
    "description": "Account Enquiries and ATM Transactions. Capability available but not yet consumed.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci101",
    "parentId": "ci100",
    "name": "Account Enquiries",
    "description": "Customer account enquiries via ATM.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci102",
    "parentId": "ci100",
    "name": "ATM Transactions",
    "description": "Customer transactions via ATM.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci110",
    "parentId": "ci001",
    "name": "Customer Experience (CEE)",
    "description": "Captures marketing outbound communications. Capability ready in CI, dependency on AEP (source).",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": null,
    "ddo": "Consumer CDO"
  },
  {
    "id": "ci111",
    "parentId": "ci110",
    "name": "Marketing Outbound",
    "description": "Outbound marketing communications to customers.",
    "status": "backlog",
    "table": "edp006_cust_interctn",
    "column": null,
    "ddo": "Consumer CDO"
  }
];

const transcatData = [
  {
    "id": "tc001",
    "parentId": null,
    "name": "Transaction Categorisation ",
    "description": "The process of organizing and classifying financial transactions into specific categories for better tracking and analysis.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc002",
    "parentId": "tc001",
    "name": "Income",
    "description": "Money received, typically on a regular basis, for work, investments, or through other sources.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc003",
    "parentId": "tc001",
    "name": "Expense",
    "description": "Money spent or costs incurred in an individual's or organization's operations.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc004",
    "parentId": "tc002",
    "name": "Salary",
    "description": "Regular payment received by an employee from an employer for their work.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc005",
    "parentId": "tc002",
    "name": "Government payments",
    "description": "Financial support provided by the government, such as pensions, benefits, or social security.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc006",
    "parentId": "tc002",
    "name": "Investments & Interest",
    "description": "Earnings from investments, including dividends, interest from savings accounts, bonds, and other investment vehicles.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc007",
    "parentId": "tc002",
    "name": "Loan deposit",
    "description": "Initial payment made when taking out a loan, often referred to as a down payment.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc008",
    "parentId": "tc002",
    "name": "Other income",
    "description": "Earnings from sources outside regular employment or primary business activities.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc009",
    "parentId": "tc002",
    "name": "Insurance",
    "description": "Financial protection or reimbursement against losses from specific risks, paid in the form of premiums.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc010",
    "parentId": "tc002",
    "name": "Child support",
    "description": "Child support in banking resfers to payments made for the financial support of a child.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc011",
    "parentId": "tc002",
    "name": "Transfers",
    "description": "Moving funds from one account to another.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc012",
    "parentId": "tc002",
    "name": "Deposits",
    "description": "Adding funds to an account, typically through cash, cheque, or electronic transfer, increasing the account balance.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc013",
    "parentId": "tc002",
    "name": "Rental Income",
    "description": "the earnings a property owner receives from leasing their property to tenants, which can be deposited into a bank account.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc014",
    "parentId": "tc003",
    "name": "Transport",
    "description": "The movement of funds or documents between locations.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc015",
    "parentId": "tc003",
    "name": "Fees & Charges",
    "description": "Costs applied to accounts or transactions for services provided by the bank.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc016",
    "parentId": "tc003",
    "name": "Withdrawals & Transfers",
    "description": "Withdrawing funds from an account and moving funds between accounts, respectively.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc017",
    "parentId": "tc003",
    "name": "Expenses & Payments",
    "description": "The outflow of money from an account to cover costs or obligations, including bills, loans, and purchases.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc018",
    "parentId": "tc003",
    "name": "Financials",
    "description": "Financials are the performance and position of an individual or organization, including balance sheets, income statements, and cash flow statements.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc019",
    "parentId": "tc003",
    "name": "Investments",
    "description": "Allocation of funds into financial assets for potential future gains.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc020",
    "parentId": "tc003",
    "name": "Personal & Family",
    "description": "Expenses related to personal and family needs and activities.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc021",
    "parentId": "tc003",
    "name": "Home & Property",
    "description": "Costs associated with buying, maintaining, or improving a home or property.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc022",
    "parentId": "tc003",
    "name": "Entertainment & Recreation",
    "description": "Spending on activities and services for enjoyment and leisure.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc023",
    "parentId": "tc003",
    "name": "Food & Beverage",
    "description": "Expenditures on meals, groceries, and drinks.",
    "table": "z00005_tran_cat_cust",
    "column": "Category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc024",
    "parentId": "tc004",
    "name": "Salary",
    "description": "Regular payment received for employment.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc025",
    "parentId": "tc005",
    "name": "Social security benefits",
    "description": "Government payments to eligible individuals for financial support.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc026",
    "parentId": "tc005",
    "name": "Tax refunds",
    "description": "Reimbursement from the government for overpaid taxes.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc027",
    "parentId": "tc005",
    "name": "Centrelink payments",
    "description": "Financial support from the government centrelink for those in need.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc028",
    "parentId": "tc005",
    "name": "Social security benefits",
    "description": "Government payments to eligible individuals for financial support.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc029",
    "parentId": "tc006",
    "name": "Dividends",
    "description": "Payments made to shareholders from a company’s profits.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc030",
    "parentId": "tc006",
    "name": "Investments earnings",
    "description": "Income generated from investments, such as interest, dividends, and capital gains.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc031",
    "parentId": "tc006",
    "name": "Interest earnings",
    "description": "Income received from interest-bearing accounts or investments.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc032",
    "parentId": "tc007",
    "name": "Loan deposit",
    "description": "Initial payment made when securing a loan.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc033",
    "parentId": "tc007",
    "name": "Payday Lender Deposit",
    "description": "Funds deposited from a short-term, high-interest loan.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc034",
    "parentId": "tc008",
    "name": "Other income",
    "description": "Earnings from sources outside regular employment or primary business activities.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc035",
    "parentId": "tc008",
    "name": "Proceeds of sale",
    "description": "Money received from selling assets or property.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc036",
    "parentId": "tc008",
    "name": "Superannuation payments",
    "description": "Contributions to retirement savings funds.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc037",
    "parentId": "tc009",
    "name": "Insurance payments",
    "description": "Payouts from insurance claims or policies.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc038",
    "parentId": "tc010",
    "name": "Child support",
    "description": "Financial contributions made to support a child's living expenses",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc039",
    "parentId": "tc011",
    "name": "Transfer In",
    "description": "Funds moved into an account from another account.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc040",
    "parentId": "tc012",
    "name": "Deposits",
    "description": "Adding funds to an account, increasing the balance.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc041",
    "parentId": "tc012",
    "name": "Adjustments & Errors",
    "description": "Corrections made to account balances due to mistakes or changes.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc042",
    "parentId": "tc012",
    "name": "Gambling Deposits",
    "description": "Money added to an account for gambling purposes.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc043",
    "parentId": "tc013",
    "name": "Rental Income",
    "description": "Earnings from leasing property to tenants.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc044",
    "parentId": "tc014",
    "name": "Petrol",
    "description": "Costs for fuel for vehicles.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc045",
    "parentId": "tc014",
    "name": "Public Transport",
    "description": "Expenses for buses, trains, and other public transportation services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc046",
    "parentId": "tc014",
    "name": "Taxi & Rental Car",
    "description": "Costs for taxi rides and rental vehicles.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc047",
    "parentId": "tc014",
    "name": "Motor vehicle Servicing & Expenses",
    "description": "Costs related to maintaining and repairing vehicles.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc048",
    "parentId": "tc014",
    "name": "Parking & Tolls",
    "description": "Fees for parking and using toll roads.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc049",
    "parentId": "tc015",
    "name": "Fees & Charges",
    "description": "Costs applied to accounts or transactions for bank services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc050",
    "parentId": "tc015",
    "name": "Dishonoured fee",
    "description": "Penalty charged when a transaction fails due to insufficient funds or other issues.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc051",
    "parentId": "tc015",
    "name": "Interest",
    "description": "Earnings from deposited funds or costs for borrowing money.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc052",
    "parentId": "tc016",
    "name": "Adjustments",
    "description": "Changes made to correct or update account balances.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc053",
    "parentId": "tc016",
    "name": "Withdrawals",
    "description": "Removing funds from an account.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc054",
    "parentId": "tc016",
    "name": "Transfer Out",
    "description": "Moving funds from one account to another.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc055",
    "parentId": "tc016",
    "name": "ATM & EFTPOS",
    "description": "Transactions made using Automated Teller Machines or Electronic Funds Transfer at Point of Sale.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc056",
    "parentId": "tc016",
    "name": "Savings",
    "description": "Money set aside for future use, typically in a savings account.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc057",
    "parentId": "tc017",
    "name": "Expenses & Payments",
    "description": "Outflow of money to cover costs or obligations.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc058",
    "parentId": "tc017",
    "name": "Telecommunications",
    "description": "Costs for phone, internet, and other communication services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc059",
    "parentId": "tc017",
    "name": "Insurance",
    "description": "Payments for policies protecting against risks and losses.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc060",
    "parentId": "tc017",
    "name": "Professional & Govt services",
    "description": "Fees for professional services and government-related expenses.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc061",
    "parentId": "tc017",
    "name": "Memberships & Subscriptions",
    "description": "Costs for joining clubs, organizations, or subscribing to services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc062",
    "parentId": "tc017",
    "name": "Accounting, Legal & Financial services",
    "description": "Fees for professional financial advice, legal services, and accounting.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc063",
    "parentId": "tc017",
    "name": "Parental & Child support",
    "description": "Financial contributions to support a child or dependent.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc064",
    "parentId": "tc017",
    "name": "Gifts & Donations",
    "description": "Money given to others or charitable organizations.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc065",
    "parentId": "tc017",
    "name": "Freight, Postage & Couriers",
    "description": "Costs for shipping, mailing, and courier services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc066",
    "parentId": "tc017",
    "name": "Fines",
    "description": "Penalties imposed for violations or infractions.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc067",
    "parentId": "tc017",
    "name": "Tax payments",
    "description": "Money paid to the government for taxes owed.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc068",
    "parentId": "tc017",
    "name": "Stamp duty & Taxes",
    "description": "Government-imposed charges on certain transactions, like property transfers.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc069",
    "parentId": "tc017",
    "name": "Utilities",
    "description": "Costs for essential services like water, electricity, and gas.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc070",
    "parentId": "tc018",
    "name": "Credit Cards Westpac Group",
    "description": "Transactions or payments related to Westpac Group credit cards.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc071",
    "parentId": "tc018",
    "name": "Other Loans Westpac Group",
    "description": "Payments for other types of loans provided by Westpac Group.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc072",
    "parentId": "tc018",
    "name": "Mortgage Westpac Group",
    "description": "Payments towards a home loan provided by Westpac Group.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc073",
    "parentId": "tc018",
    "name": "Car loan",
    "description": "Payments for a vehicle loan.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc074",
    "parentId": "tc018",
    "name": "Credit card OFI",
    "description": "Transactions or payments related to credit cards from Other Financial Institutions.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc075",
    "parentId": "tc018",
    "name": "Mortgage OFI",
    "description": "Payments towards a home loan from Other Financial Institutions.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc076",
    "parentId": "tc018",
    "name": "Other Loans OFI",
    "description": "Payments for other types of loans from Other Financial Institutions.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc077",
    "parentId": "tc018",
    "name": "Collections",
    "description": "Recovering overdue payments or debts.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc078",
    "parentId": "tc018",
    "name": "Payday Loans",
    "description": "Short-term, high-interest loans.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc079",
    "parentId": "tc018",
    "name": "Personal Loans OFI",
    "description": "Payments for personal loans from Other Financial Institutions.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc080",
    "parentId": "tc018",
    "name": "Personal Loans Westpac Group",
    "description": "Payments for personal loans from Westpac Group.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc081",
    "parentId": "tc018",
    "name": "Other payments",
    "description": "Miscellaneous or unspecified payments.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc082",
    "parentId": "tc018",
    "name": "Loans",
    "description": "Borrowed money that must be repaid with interest.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc083",
    "parentId": "tc019",
    "name": "Investments",
    "description": "Allocating funds into financial assets for future gains.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc084",
    "parentId": "tc019",
    "name": "Superannuation",
    "description": "Retirement savings plans or funds.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc085",
    "parentId": "tc019",
    "name": "Property  ",
    "description": "Real estate or land ownership.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc086",
    "parentId": "tc019",
    "name": "Shares & Managed funds",
    "description": "Investments in stocks and professionally managed investment funds.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc087",
    "parentId": "tc020",
    "name": "Retail",
    "description": "Purchases made from stores or online shopping.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc088",
    "parentId": "tc020",
    "name": "Kids",
    "description": "Expenses related to children’s needs and activities.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc089",
    "parentId": "tc020",
    "name": "Health, Medical & Personal care",
    "description": "Costs for healthcare, medical services, and personal care items.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc090",
    "parentId": "tc020",
    "name": "Pets",
    "description": "Expenses for pet care, including food, grooming, and veterinary services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc091",
    "parentId": "tc020",
    "name": "Clothing, Shoes & Accessories",
    "description": "Purchases of apparel and related items.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc092",
    "parentId": "tc020",
    "name": "Gym, Sports & Fitness",
    "description": "Spending on gym memberships, sports equipment, and fitness activities.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc093",
    "parentId": "tc020",
    "name": "Education & Training",
    "description": "Costs for schooling, courses, and professional development.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc094",
    "parentId": "tc020",
    "name": "Wedding",
    "description": "Expenses related to wedding ceremonies and receptions.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc095",
    "parentId": "tc021",
    "name": "Rent",
    "description": "Payments for leasing residential or commercial property.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc096",
    "parentId": "tc021",
    "name": "Furnishing",
    "description": "Purchases of furniture and home decor.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc097",
    "parentId": "tc021",
    "name": "Technology & Appliances",
    "description": "Spending on electronic devices and household appliances.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc098",
    "parentId": "tc021",
    "name": "Homeware, Renovations & Outdoor",
    "description": "Costs for home improvement, decor, and outdoor equipment.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc099",
    "parentId": "tc021",
    "name": "Services & Tradespeople",
    "description": "Payments for professional services like plumbing, electrical work, and other trades.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc100",
    "parentId": "tc021",
    "name": "Strata, Body Corporate, Land Tax and Council",
    "description": "Fees and taxes for property management and local government services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc101",
    "parentId": "tc022",
    "name": "Movies, Music & Games",
    "description": "Spending on entertainment media and gaming.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc102",
    "parentId": "tc022",
    "name": "Holidays & Travel",
    "description": "Costs for vacations, travel tickets, and accommodations.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc103",
    "parentId": "tc022",
    "name": "Hotels & Accomodation",
    "description": "Payments for staying in hotels and other lodging.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc104",
    "parentId": "tc022",
    "name": "Sports & Leisure",
    "description": "Spending on sports events and leisure activities.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc105",
    "parentId": "tc022",
    "name": "Books, News & Subscriptions",
    "description": "Purchases of reading materials and news services.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc106",
    "parentId": "tc022",
    "name": "Gaming & Lotteries",
    "description": "Spending on gambling and lottery tickets.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc107",
    "parentId": "tc023",
    "name": "Cafes, Restaurants & Dining",
    "description": "Expenses for eating out and dining experiences.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc108",
    "parentId": "tc023",
    "name": "Beverages",
    "description": "Purchases of drinks, both alcoholic and non-alcoholic.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  },
  {
    "id": "tc109",
    "parentId": "tc023",
    "name": "Food & Groceries",
    "description": "Spending on food items and household groceries.",
    "table": "z00005_tran_cat_cust",
    "column": "sub_category",
    "ddo": "Consumer CDO"
  }
];

const PRODUCT_CONFIG = {
  cc: { name: 'Customer Cortex', edp: 'EDP001', icon: '🧠', description: 'A holistic 360-degree view of every customer — profiles, financial patterns, product holdings, and predictive ML scores.', data: cortexData, rootId: 'cc001' },
  ci: { name: 'Customer Interactions', edp: 'EDP006', icon: '💬', description: 'A consolidated view of all channel interactions — branch, CRM, and digital — across the customer journey.', data: interactionsData, rootId: 'ci001' },
  tc: { name: 'Transaction Categorisation', edp: 'EDP004', icon: '💳', description: 'AI-powered categorisation of income and expenses across 92 categories, fuelling lending and compliance decisions.', data: transcatData, rootId: 'tc001' }
};
