import React, { useEffect, useState } from "react";
import apiClient from "../../recoilstore/userStores";
import { useParams } from "react-router-dom";
import { BiSolidMessageSquareEdit } from "react-icons/bi";
import { AiOutlineFileProtect } from "react-icons/ai";
import Swal from "sweetalert2";
const ViewReportDSR = () => {
  const convertToThaiDate1 = (dateString) => {
    const date = new Date(dateString);

    const thaiMonths = [
      "ม.ค.",
      "ก.พ.",
      "มี.ค.",
      "เม.ย.",
      "พ.ค.",
      "มิ.ย.",
      "ก.ค.",
      "ส.ค.",
      "ก.ย.",
      "ต.ค.",
      "พ.ย.",
      "ธ.ค.",
    ];

    const day = date.getDate();
    const month = thaiMonths[date.getMonth()];
    const year = date.getFullYear() + 543;

    return `${day} ${month} ${year}`;
  };

  const convertToThaiDateFull = (dateString) => {
    const date = new Date(dateString);

    const thaiMonths = [
      "มกราคม",
      "กุมภาพันธ์",
      "มีนาคม",
      "เมษายน",
      "พฤษภาคม",
      "มิถุนายน",
      "กรกฎาคม",
      "สิงหาคม",
      "กันยายน",
      "ตุลาคม",
      "พฤศจิกายน",
      "ธันวาคม",
    ];

    const day = date.getDate();
    const month = thaiMonths[date.getMonth()];
    const year = date.getFullYear() + 543;

    return `${day} ${month} ${year}`;
  };

  const [data, setData] = useState(null);

  const { CTM_Idnumber } = useParams();

  const [getDataShow, setgetDataShow] = useState([]); //แสดงข้อมูลเดี่ยว

  const [getDataReasons, setgetDataSReasons] = useState([]); //แสดงข้อมูลเดี่ยว
  const [getDataScore, setgetDataScore] = useState([]); //แสดงข้อมูลเดี่ยว

  const handleStatusClick = async (idForm) => {
    const params = {
      idForm: idForm,
    };
    try {
      // ✅ 1. ส่ง idForm ไป WHERE ที่ API (ถูกต้อง)
      const { data } = await apiClient.get(
        "/api/insurances/datacustomers_AdminSingle",
        {
          params,
        },
      );

      const { status, result, resultReasons, resultCreditscore, message } =
        data;

      if (status === 200) {
        // console.log("✅ ดึงข้อมูล PDF สำเร็จ");
        // console.log("📦 result จากหลังบ้าน:", result);
        setgetDataShow(result[0]);
        setgetDataSReasons(resultReasons);
        setgetDataScore(resultCreditscore);
      } else {
        console.error("❌ ไม่สำเร็จ:", message);
      }

      if (!data || !data.status) {
        console.error("ไม่พบข้อมูลสำหรับ PDF");
        return;
      }
    } catch (error) {
      console.error("โหลดข้อมูลสำหรับ PDF ไม่สำเร็จ:", error);
    }
  };

  useEffect(() => {
    handleStatusClick(CTM_Idnumber);
  }, [CTM_Idnumber]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        Swal.fire({
          icon: "warning",
          title: "ไม่อนุญาตให้พิมพ์เอกสารนี้",
          text: "เอกสารนี้ใช้สำหรับงานตรวจสอบเครดิตภายในเท่านั้น",
          confirmButtonText: "รับทราบ",
          confirmButtonColor: "#dc2626",
          backdrop: true,
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isPassed = getDataShow.SCORE_credit_check_result === "ผ่าน";
  const resultColor = isPassed ? "#03a84a" : "#d01d1d";
  const creditScoreLeftReasons = getDataScore.slice(0, 3);
  const creditScoreRightReasons = getDataScore.slice(3);

  const reportWrapStyle = {
    width: "87%",
    display: "flex",
    justifyContent: "center",
    overflowX: "auto",
    padding: "0 16px",
  };

  const pageStyle = {
    width: "1280px",
    minWidth: "1280px",
    maxWidth: "1280px",
    margin: "12px auto",
    padding: "16px 20px",
    background: "#ffffff",
    border: "1px solid #dbe3ef",
    borderRadius: "14px",
    boxShadow: "0 12px 34px rgba(15, 23, 42, 0.1)",
    color: "#0f172a",
    fontFamily: '"THSarabunPSK", "TH Sarabun New", sans-serif',
    fontSize: "19px",
    lineHeight: 1.16,
    WebkitTextSizeAdjust: "none",
    textSizeAdjust: "none",
  };

  const fieldStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 10px",
    border: "1px solid #e2e8f0",
    borderRadius: "9px",
    background: "#f8fafc",
    minHeight: "40px",
  };

  const labelStyle = {
    display: "inline-flex",
    flex: "0 0 auto",
    color: "#64748b",
    fontSize: "15px",
    fontWeight: 700,
  };

  const valueStyle = {
    display: "inline-flex",
    flex: 1,
    color: "#0f172a",
    fontSize: "20px",
    fontWeight: 800,
    minWidth: 0,
  };

  const sectionTitleStyle = {
    display: "inline-block",
    padding: "3px 9px",
    borderRadius: "999px",
    background: "#eff6ff",
    color: "#1d4ed8",
    fontSize: "19px",
    fontWeight: 900,
    marginBottom: "4px",
  };

  const InfoCard = ({ label, children }) => (
    <div style={fieldStyle}>
      <span style={labelStyle}>{label}</span>
      <span style={valueStyle}>{children || "-"}</span>
    </div>
  );

  return (
    <>
      <div style={reportWrapStyle}>
        <div className="report-container watermark" style={pageStyle}>
        {/* HEADER */}
        <div
          className="header-section"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "9px",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <img
            src="/logo SAK เลขเสียภาษี.png"
            className="logo-img"
            style={{ width: "270px", display: "block" }}
          />
          <div
            style={{
              // minWidth: "235px",
              textAlign: "right",
              padding: "8px 12px",
              borderRadius: "12px",
              border: "1px solid #dbeafe",
              background: "#f8fbff",
            }}
          >
            <span style={labelStyle}>เลขที่แบบฟอร์ม : </span>
   
            <span style={valueStyle}>{getDataShow.CTM_form_number}</span>
          </div>
        </div>

        <div style={{ textAlign: "center", margin: "9px 0 8px" }}>
          <div style={{ fontSize: "29px", fontWeight: 900 }}>
            รายงานผลการตรวจสอบข้อมูลเครดิต
          </div>
          <div style={{ fontSize: "16px", color: "#64748b", fontWeight: 700 }}>
            ข้อมูลสำหรับประกอบการพิจารณาสินเชื่อภายในบริษัท
          </div>
        </div>

        {/* INFO GRID */}
        <div
          className="info-table"
          style={{
            display: "grid",
            gridTemplateColumns: "0.85fr 1.45fr 1fr",
            gap: "7px",
            marginTop: "8px",
          }}
        >
          <InfoCard label="วันที่รายงานผล">
            {convertToThaiDateFull(getDataShow.Form_date_inspertor)}
          </InfoCard>
          <InfoCard label="ชื่อ - นามสกุล ลูกค้า">
            {getDataShow.CTM_title_name}
            {getDataShow.CTM_firstname} {getDataShow.CTM_lastname}
          </InfoCard>
          <InfoCard label="สาขา/หน่วย">{getDataShow.CTM_business_zone}</InfoCard>
          <InfoCard label="เลขบัตรประชาชน">
            {getDataShow.CTM_citizen_id}
          </InfoCard>
          <InfoCard label="วงเงินขอสินเชื่อ">
            {Number(getDataShow?.Form_loan_amount || 0).toLocaleString(
              "th-TH",
            )}{" "}
            บาท
          </InfoCard>
          <InfoCard label="ประเภทสินเชื่อ">{getDataShow.LTNL_Name}</InfoCard>
        </div>
        {getDataShow?.SCORE_project_status === "y" && (
          <div
            style={{
              marginTop: "7px",
              padding: "5px 10px",
              borderRadius: "10px",
              border: "1px solid #fecdd3",
              background: "#fff1f2",
              color: "#be123c",
              fontWeight: 900,
              fontSize: "21px",
              textAlign: "center",
            }}
          >
            ลูกค้าเข้าร่วมโครงการ "คุณสู้ เราช่วย"
          </div>
        )}

        {/* SECTION 1–2 */}
        <div
          style={{
            marginTop: "8px",
            padding: "10px",
            border: "1px solid #dbe3ef",
            borderRadius: "12px",
            background: "#ffffff",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr", gap: "8px" }}>
            <div
              style={{
                padding: "7px 10px",
                borderRadius: "9px",
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                fontSize: "20px",
                fontWeight: 800,
              }}
            >
              1. มีสินเชื่อส่วนบุคคลภายใต้การกำกับ จำนวน{" "}
              {getDataShow.SCORE_loan_amount} แห่ง
            </div>
            <div
              style={{
                padding: "7px 10px",
                borderRadius: "9px",
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                fontSize: "20px",
                fontWeight: 800,
              }}
            >
              2. สถานะการเป็นบุคคลล้มละลาย :{" "}
              {getDataShow.SCORE_bankrupt_status === "no" && (
                <span style={{ fontWeight: 700 }}>
                  ไม่เป็น (อ้างอิงข้อมูลบุคคลล้มละลายจากกรมบังคับคดี)
                </span>
              )}
              {getDataShow.SCORE_bankrupt_status === "yes" && (
                <span style={{ color: "red", fontWeight: "bold" }}>
                  เป็น (อ้างอิงข้อมูลบุคคลล้มละลายจากกรมบังคับคดี)
                </span>
              )}
            </div>
          </div>

          <div
            style={{
              marginTop: "8px",
              padding: "10px 12px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #102b4d 0%, #12345e 100%)",
              color: "#ffffff",
              boxShadow: "0 10px 22px rgba(15, 23, 42, 0.2)",
              
            }}
          >
            <div style={{ fontSize: "22px", fontWeight: 900, marginBottom: "7px" }}>
              3. คะแนนเครดิต
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1.15fr",
                gap: "8px",
                
              }}
            >
              {[
                ["คะแนนเครดิต", getDataShow.SCORE_credit_score],
                ["ระดับคะแนนเครดิต", getDataShow.SCORE_credit_level],
                [
                  "ความน่าจะเป็นในการชำระหนี้คืน",
                  getDataShow.SCORE_percent_behavior,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    padding: "9px 10px",
                    borderRadius: "12px",
                    color :"#102f54",
                  
                    background: "rgba(250, 250, 250, 1)",
                    border: "1px solid rgba(255,255,255,0.18)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "25px", opacity: 1, fontWeight: 800 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: "60px", fontWeight: 900, lineHeight: 1 }}>
                    {value || "-"}
                  </div>
                </div>
              ))}

              <div
                style={{
                  padding: "9px 10px",
                  borderRadius: "12px",
                  background: resultColor,
                  border: `2px solid ${resultColor}`,
                  color: "#ffffff",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "20px",
                    color: "#ffffff",
                    fontWeight: 800,
                  }}
                >
                  ผลการตรวจสอบข้อมูลเครดิต
                </div>
                <div style={{ fontSize: "42px", fontWeight: 900, lineHeight: 1 }}>
                  {getDataShow.SCORE_credit_check_result || "-"}
                </div>
                <div
                  style={{
                    fontSize: "20px",
                    color: "#ffffff",
                    fontWeight: 800,
                  }}
                >
                  ( {getDataShow.SCORE_Risk || "-"} )
                </div>
              </div>
            </div>
          </div>

          {/* REASONS */}
          <div className="reason-block" style={{ marginTop: "8px" }}>
            <b
              style={{
                ...sectionTitleStyle,
                background: "#fef2f2",
                color: "#b91c1c",
              }}
            >
              3.1 เหตุผลประกอบเพิ่มเติม
            </b>

            <div className="reason-content">
              {getDataReasons && getDataReasons.length > 0 ? (
                getDataReasons.map((item, index) => {
                  const statusCode =
                    item.account_status?.match(/\((\d+)\)/)?.[1];

                  const warningStatus = ["30", "31", "33"];
                  const isWarning = warningStatus.includes(statusCode);

                  return (
                    <div
                      key={index}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "650px 1fr",
                        gap: "10px",
                        fontSize: "19px",
                        padding: "2px 0",
                        borderBottom: "1px dashed #e2e8f0",
                      }}
                    >
                      <span
                        style={{
                          color: isWarning ? "#d32f2f" : "#000",
                          fontWeight: isWarning ? 800 : 500,
                        }}
                      >
                        {item.account_status || ""}
                        {item.account_total ? (
                          <> จำนวน {item.account_total} บัญชี</>
                        ) : null}
                      </span>

                      <span style={{ fontWeight: 800 }}>
                        {item.account_detal || "-"}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div style={{ fontSize: "19px" }}>-</div>
              )}
            </div>

            <b style={sectionTitleStyle} className="mt-2">3.2 เหตุผลประกอบคะแนนเครดิต</b>

            <div
              className="reason-content"
              style={
                getDataScore.length > 3
                  ? {
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      columnGap: "28px",
                      alignItems: "start",
                    }
                  : undefined
              }
            >
              {getDataScore.length > 0 ? (
                getDataScore.length > 3 ? (
                  <>
                    <div>
                      {creditScoreLeftReasons.map((item, index) => (
                        <div
                          key={index}
                          className="reason-item"
                          style={{
                            fontSize: "19px",
                            padding: "2px 0",
                            borderBottom: "1px dashed #e2e8f0",
                          }}
                        >
                          {item.credit_reason}
                        </div>
                      ))}
                    </div>
                    <div>
                      {creditScoreRightReasons.map((item, index) => (
                        <div
                          key={index}
                          className="reason-item"
                          style={{
                            fontSize: "19px",
                            padding: "2px 0",
                            borderBottom: "1px dashed #e2e8f0",
                          }}
                        >
                          {item.credit_reason}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  getDataScore.map((item, index) => (
                    <div
                      key={index}
                      className="reason-item"
                      style={{ fontSize: "19px", padding: "2px 0" }}
                    >
                      {item.credit_reason}
                    </div>
                  ))
                )
              ) : (
                <div className="reason-item" style={{ fontSize: "19px" }}>
                  -
                </div>
              )}
            </div>
          </div>
          {/* FOOT NOTE */}
          <div className="footer-date" style={{ fontSize: "19px", marginTop: "4px" }}>
            ข้อมูล ณ วันที่{" "}
            {convertToThaiDateFull(getDataShow.SCORE_ncb_enddate)}
          </div>
        </div>


        <div
          style={{
            fontSize: "18px",
            width: "100%",
            marginTop: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                flex: 1,
              }}
            >
              <div style={{ marginBottom: "4px" }}>
                <span
                  style={{
                    ...sectionTitleStyle,
                    marginBottom: 0,
                  }}
                >
                  คำอธิบายเพิ่มเติม
                </span>
              </div>
              <div
                style={{
                  minHeight: "58px",
                  border: "1px solid #dbe3ef",
                  borderRadius: "10px",
                  padding: "8px 10px",
                  background: "#f8fafc",
                  fontSize: "18px",
                }}
              >
                {getDataShow.SCORE_additional_fee || "-"}
              </div>
            </div>

          
          </div>
        </div>


        {/* CREDIT SCORE TABLE */}
        <div
          className="notice-section"
          style={{
            marginTop: "8px",
            padding: "9px 12px",
            borderRadius: "12px",
            background: "#fffbeb",
            border: "1px solid #fde68a",
            fontSize: "18px",
          }}
        >
          {/* ข้อความเตือน */}
          <div
            className="notice-warning"
            style={{ fontSize: "18px", color: "#b91c1c", fontWeight: 900 }}
          >
            ห้ามเปิดเผยเอกสารฉบับนี้ให้กับผู้อื่นเพื่อวัตถุประสงค์อื่นที่ไม่เกี่ยวข้องกับการพิจารณาสินเชื่อโดยเด็ดขาด
            ตามกฎหมายว่าด้วยการคุ้มครองข้อมูลส่วนบุคคล
          </div>

          {/* หมายเหตุ */}
          <div className="notice-title" style={{ fontSize: "18px", fontWeight: 900 }}>
            หมายเหตุ :
          </div>

          {/* ข้อ 1 */}
          <div className="notice-row" style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "4px" }}>
            <span className="notice-no" style={{ fontSize: "18px", fontWeight: 900 }}>
              1.
            </span>
            <div className="notice-text" style={{ fontSize: "18px" }}>
              {/* <span className="notice-bold"> */}
              คุณสมบัติผู้ขอสินเชื่อส่วนบุคคล รายได้ไม่เกิน 30,000 บาท/เดือน
              มีสินเชื่อส่วนบุคคลภายใต้การกำกับไม่เกิน 2 แห่ง
              {/* </span> */}
              <span className="notice-bold" style={{ fontSize: "18px", fontWeight: 900 }}>
                (ตามเรทพิจารณาการให้สินเชื่อส่วนบุคคลภายใต้การกำกับ)
              </span>
            </div>
          </div>

          {/* ข้อ 2 */}
          <div className="notice-row" style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "4px", fontSize: "18px" }}>
            <span className="notice-no" style={{ fontWeight: 900 }}>2.</span>
            <div className="notice-text">
              ลูกค้าใหม่ ที่มีสถานะเป็นบุคคลล้มละลาย ไม่ให้สินเชื่อ
              (ตามประกาศที่ 882/2556)
            </div>
          </div>

          {/* ข้อ 3 */}
          <div className="notice-row" style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "4px", fontSize: "18px" }}>
            <span className="notice-no" style={{ fontWeight: 900 }}>3.</span>
            <div className="notice-text">
              ผลการตรวจสอบข้อมูลเครดิต เป็นไปตามประกาศ
              เรื่องหลักเกณฑ์การพิจารณาผลตรวจสอบข้อมูลเครดิต ก่อนอนุมัติสินเชื่อ
              {/* <span className="notice-dots"> ................ </span> */}
            </div>
          </div>
        </div>
          <div
              style={{
                width: "285px",
                border: "1px solid #cbd5e1",
                borderRadius: "12px",
                padding: "10px",
                margin:"10px",
                textAlign: "center",
                background: "#ffffff",
                boxShadow: "0 6px 16px rgba(15, 23, 42, 0.08)",
              }}
            >
              <div
                style={{
                  fontSize: "19px",
                  fontWeight: 900,
                  marginBottom: "6px",
                  textAlign: "center",
                }}
              >
                ผู้รายงานผลการตรวจสอบ
              </div>

              <div style={{ fontSize: "18px", fontWeight: 800 }}>
                {getDataShow.Form_Name_Inspector}
              </div>
              <div style={{ fontSize: "17px", color: "#475569" }}>
                {getDataShow.Form_Name_Positon}
              </div>

              <div style={{ marginTop: "4px", fontSize: "17px" }}>
                วันที่{convertToThaiDate1(getDataShow.Form_date_inspertor)}
              </div>
            </div>
        </div>
        
      </div>
    </>
  );
};

export default ViewReportDSR;
