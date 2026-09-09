import { useEffect, useState } from "react";
import { BASE_URL_Dashboardd } from "../../apiUrl/Api_Url";
import apiClient from "../../recoilstore/userStores";

import { BsPeopleFill } from "react-icons/bs";
import {
  FaCheck,
  FaMoneyCheckAlt,
  FaPen,
  FaPlus,
  FaSyncAlt,
  FaTimes,
} from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import Swal from "sweetalert2";

const pageStyles = {
  page: {
    backgroundColor: "#f5f7fb",
    minHeight: "calc(100vh - 56px)",
    padding: "18px 0 28px",
  },
  pageHeader: {
    backgroundColor: "#ffffff",
    border: "1px solid #e6eaf0",
    borderRadius: "8px",
    padding: "18px 20px",
    marginBottom: "18px",
  },
  titleWrap: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  iconBox: {
    width: "44px",
    height: "44px",
    borderRadius: "8px",
    backgroundColor: "#eef4ff",
    color: "#143b73",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  pageTitle: {
    margin: 0,
    fontWeight: 700,
    fontSize: "18px",
    color: "#111827",
    lineHeight: 1.35,
  },
  pageSubtitle: {
    margin: "4px 0 0",
    color: "#667085",
    fontSize: "13px",
  },
  breadcrumb: {
    margin: 0,
    backgroundColor: "transparent",
    padding: 0,
    fontSize: "13px",
  },
  panel: {
    backgroundColor: "#ffffff",
    border: "1px solid #e6eaf0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(16, 24, 40, 0.04)",
    overflow: "hidden",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "18px 18px 14px",
    borderBottom: "1px solid #eef1f5",
    backgroundColor: "#ffffff",
  },
  panelTitleWrap: {
    minWidth: 0,
  },
  panelTitle: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    margin: 0,
    fontSize: "16px",
    fontWeight: 700,
    color: "#111827",
  },
  panelIcon: {
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontSize: "16px",
  },
  panelMeta: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "10px",
  },
  metaPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    border: "1px solid #e5e7eb",
    borderRadius: "999px",
    padding: "4px 10px",
    color: "#475467",
    backgroundColor: "#f9fafb",
    fontSize: "12px",
    lineHeight: 1.2,
  },
  metaDot: {
    width: "7px",
    height: "7px",
    borderRadius: "999px",
    display: "inline-block",
    flexShrink: 0,
  },
  reloadButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    borderRadius: "8px",
    border: "1px solid #d0d5dd",
    backgroundColor: "#ffffff",
    color: "#344054",
    padding: "8px 12px",
    fontSize: "13px",
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  panelBody: {
    padding: "16px 18px 18px",
  },
  addForm: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    gap: "10px",
    marginBottom: "16px",
  },
  input: {
    height: "40px",
    border: "1px solid #d0d5dd",
    borderRadius: "8px",
    padding: "8px 12px",
    color: "#111827",
    fontSize: "14px",
    outline: "none",
    width: "100%",
  },
  editInput: {
    height: "34px",
    border: "1px solid #98a2b3",
    borderRadius: "8px",
    padding: "6px 10px",
    color: "#111827",
    fontSize: "13px",
    outline: "none",
    width: "100%",
    backgroundColor: "#ffffff",
  },
  addButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    height: "40px",
    border: "1px solid #143b73",
    borderRadius: "8px",
    backgroundColor: "#143b73",
    color: "#ffffff",
    padding: "0 16px",
    fontSize: "14px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },
  tableWrap: {
    border: "1px solid #eef1f5",
    borderRadius: "8px",
    overflow: "hidden",
  },
  table: {
    margin: 0,
    fontSize: "13px",
  },
  th: {
    backgroundColor: "#f8fafc",
    color: "#475467",
    fontWeight: 700,
    borderBottom: "1px solid #e6eaf0",
    padding: "12px",
    whiteSpace: "nowrap",
  },
  td: {
    borderTop: "1px solid #eef1f5",
    color: "#344054",
    padding: "12px",
    verticalAlign: "middle",
  },
  idText: {
    color: "#667085",
    fontVariantNumeric: "tabular-nums",
  },
  nameText: {
    color: "#111827",
    fontWeight: 650,
    lineHeight: 1.45,
  },
  emptyCell: {
    color: "#667085",
    padding: "34px 12px",
    textAlign: "center",
  },
  statusButtonBase: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    minWidth: "104px",
    height: "30px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
    border: "1px solid",
  },
  actionGroup: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
  },
  iconActionButton: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    border: "1px solid #d0d5dd",
    backgroundColor: "#ffffff",
    color: "#475467",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
  },
  saveActionButton: {
    borderColor: "#abefc6",
    backgroundColor: "#ecfdf3",
    color: "#067647",
  },
  cancelActionButton: {
    borderColor: "#fedf89",
    backgroundColor: "#fffaeb",
    color: "#b54708",
  },
  statusActive: {
    backgroundColor: "#ecfdf3",
    borderColor: "#abefc6",
    color: "#067647",
  },
  statusInactive: {
    backgroundColor: "#f9fafb",
    borderColor: "#d0d5dd",
    color: "#667085",
  },
  statusDot: {
    width: "7px",
    height: "7px",
    borderRadius: "999px",
    display: "inline-block",
    backgroundColor: "currentColor",
  },
};

const getResponseList = (data, responseKeys) => {
  if (Array.isArray(data)) return data;

  for (const key of responseKeys) {
    if (Array.isArray(data?.[key])) return data[key];
  }

  return [];
};

const isActiveStatus = (status) => String(status) === "1";

const formatDateTime = (dateTime) => {
  if (!dateTime) return "-";

  const date = new Date(dateTime);

  return date.toLocaleString("th-TH", {
    day: "numeric",
    month: "long",
    year: "numeric",
   
  }) ;
};

const confirmStatusChange = async ({ title, name, nextStatus }) => {
  const actionText = nextStatus === "1" ? "เปิดแสดงผล" : "ปิดแสดงผล";

  const result = await Swal.fire({
    icon: "question",
    title: `ยืนยัน${actionText}?`,
    text: `ต้องการ${actionText} "${name || "-"}" ใน${title} ใช่หรือไม่`,
    showCancelButton: true,
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก",
    confirmButtonColor: nextStatus === "1" ? "#067647" : "#b54708",
    cancelButtonColor: "#667085",
    reverseButtons: true,
  });

  return result.isConfirmed;
};

const TypeTable = ({
  title,
  addPlaceholder,
  icon: Icon,
  iconStyle,
  idField,
  nameField,
  dateField,
  statusField,
  items,
  newName,
  loading,
  saving,
  editingId,
  editingName,
  updatingId,
  onChangeNewName,
  onStartEdit,
  onChangeEditingName,
  onCancelEdit,
  onSaveEdit,
  onAdd,
  onReload,
  onToggleStatus,
}) => {
  const activeCount = items.filter((item) =>
    isActiveStatus(item?.[statusField])
  ).length;
  const inactiveCount = items.length - activeCount;

  return (
    <div className="h-100" style={pageStyles.panel}>
      <div style={pageStyles.panelHeader}>
        <div style={pageStyles.panelTitleWrap}>
          <h3 className="card-title mr-2 mt-1" style={pageStyles.panelTitle}>
            <span style={{ ...pageStyles.panelIcon, ...iconStyle }}>
              <Icon />
            </span>
            <span>จัดการ{title}</span>
          </h3>
          <div style={pageStyles.panelMeta} >
            <span style={pageStyles.metaPill}>
              <span 
                style={{
                  ...pageStyles.metaDot,
                  backgroundColor: iconStyle?.color || "#143b73",
                }}
              />
              ทั้งหมด {items.length}
            </span>
            <span style={pageStyles.metaPill}>
              <span
                style={{ ...pageStyles.metaDot, backgroundColor: "#12b76a" }}
              />
              เปิด {activeCount}
            </span>
            <span style={pageStyles.metaPill}>
              <span
                style={{ ...pageStyles.metaDot, backgroundColor: "#98a2b3" }}
              />
              ปิด {inactiveCount}
            </span>
          </div>
        </div>
        <button
          style={pageStyles.reloadButton}
          type="button"
          onClick={onReload}
          disabled={loading}
          title="โหลดข้อมูลใหม่"
        >
          <FaSyncAlt /> โหลดใหม่
        </button>
      </div>

      <div style={pageStyles.panelBody}>
        <form onSubmit={onAdd} style={pageStyles.addForm}>
          <input
            type="text"
            value={newName}
            onChange={(event) => onChangeNewName(event.target.value)}
            placeholder={addPlaceholder}
            disabled={saving}
            style={pageStyles.input}
          />
          <button style={pageStyles.addButton} type="submit" disabled={saving}>
            <FaPlus /> เพิ่ม
          </button>
        </form>

        <div className="table-responsive" style={pageStyles.tableWrap}>
          <table className="table table-hover align-middle" style={pageStyles.table}>
            <thead>
              <tr>
                <th style={{ ...pageStyles.th, width: "70px" }}>รหัส</th>
                <th style={pageStyles.th}>{title}</th>
                <th style={{ ...pageStyles.th, width: "158px" }}>วันที่เพิ่ม</th>
                <th
                  style={{
                    ...pageStyles.th,
                    width: "136px",
                    textAlign: "center",
                  }}
                >
                  สถานะ
                </th>
                <th
                  style={{
                    ...pageStyles.th,
                    width: "112px",
                    textAlign: "center",
                  }}
                >
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" style={pageStyles.emptyCell}>
                    กำลังโหลดข้อมูล...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan="5" style={pageStyles.emptyCell}>
                    ไม่พบข้อมูล{title}
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const id = item?.[idField];
                  const active = isActiveStatus(item?.[statusField]);
                  const disabled = String(updatingId) === String(id);
                  const isEditing = String(editingId) === String(id);

                  return (
                    <tr key={`${idField}-${id}`}>
                      <td style={{ ...pageStyles.td, ...pageStyles.idText }}>
                        {id}
                      </td>
                      <td style={{ ...pageStyles.td, ...pageStyles.nameText }}>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editingName}
                            onChange={(event) =>
                              onChangeEditingName(event.target.value)
                            }
                            style={pageStyles.editInput}
                            autoFocus
                          />
                        ) : (
                          item?.[nameField] || "-"
                        )}
                      </td>
                      <td style={pageStyles.td}>
                        {formatDateTime(item?.[dateField])}
                      </td>
                      <td style={{ ...pageStyles.td, textAlign: "center" }}>
                        <button
                          type="button"
                          style={{
                            ...pageStyles.statusButtonBase,
                            ...(active
                              ? pageStyles.statusActive
                              : pageStyles.statusInactive),
                          }}
                          onClick={() => onToggleStatus(item)}
                          disabled={disabled}
                        >
                          <span style={pageStyles.statusDot} />
                          {active ? "เปิดแสดงผล" : "ปิดสถานะ"}
                        </button>
                      </td>
                      <td style={{ ...pageStyles.td, textAlign: "center" }}>
                        {isEditing ? (
                          <div style={pageStyles.actionGroup}>
                            <button
                              type="button"
                              style={{
                                ...pageStyles.iconActionButton,
                                ...pageStyles.saveActionButton,
                              }}
                              onClick={() => onSaveEdit(item)}
                              disabled={disabled}
                              title="บันทึก"
                            >
                              <FaCheck />
                            </button>
                            <button
                              type="button"
                              style={{
                                ...pageStyles.iconActionButton,
                                ...pageStyles.cancelActionButton,
                              }}
                              onClick={onCancelEdit}
                              title="ยกเลิก"
                            >
                              <FaTimes />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            style={pageStyles.iconActionButton}
                            onClick={() => onStartEdit(item)}
                            title="แก้ไขชื่อ"
                          >
                            <FaPen />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const Admin_ManagementCustomType = () => {
  const [loanTypes, setLoanTypes] = useState([]);
  const [customerTypes, setCustomerTypes] = useState([]);
  const [newLoanName, setNewLoanName] = useState("");
  const [newCustomerName, setNewCustomerName] = useState("");
  const [loadingLoan, setLoadingLoan] = useState(false);
  const [loadingCustomer, setLoadingCustomer] = useState(false);
  const [savingLoan, setSavingLoan] = useState(false);
  const [savingCustomer, setSavingCustomer] = useState(false);
  const [updatingLoanId, setUpdatingLoanId] = useState("");
  const [updatingCustomerId, setUpdatingCustomerId] = useState("");
  const [editingLoanId, setEditingLoanId] = useState("");
  const [editingLoanName, setEditingLoanName] = useState("");
  const [editingCustomerId, setEditingCustomerId] = useState("");
  const [editingCustomerName, setEditingCustomerName] = useState("");

  const getLoanTypes = async () => {
    setLoadingLoan(true);

    try {
      const { data } = await apiClient.get("/api/insurances/customtype/loan");
      const result = getResponseList(data, [
        "loanTypes",
        "loanType",
        "sqlLoanType",
        "result",
        "data",
      ]);

      setLoanTypes(result);
    } catch (error) {
      console.error("โหลดข้อมูลประเภทสินเชื่อไม่สำเร็จ:", error);
      setLoanTypes([]);
    } finally {
      setLoadingLoan(false);
    }
  };

  const addLoanType = async (event) => {
    event.preventDefault();

    const name = newLoanName.trim();
    if (!name) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูล",
        text: "กรุณากรอกชื่อประเภทสินเชื่อ",
      });
      return;
    }

    setSavingLoan(true);

    try {
      await apiClient.post("/api/insurances/customtype/loan/add", {
        name,
        LTNL_Name: name,
        LTNL_Status: "1",
      });

      setNewLoanName("");
      await getLoanTypes();

      Swal.fire({
        icon: "success",
        title: "เพิ่มข้อมูลสำเร็จ",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("เพิ่มข้อมูลประเภทสินเชื่อไม่สำเร็จ:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถเพิ่มข้อมูลประเภทสินเชื่อได้",
      });
    } finally {
      setSavingLoan(false);
    }
  };

  const updateLoanTypeStatus = async (item) => {
    const id = item?.LTNL_id;
    const nextStatus = isActiveStatus(item?.LTNL_Status) ? "0" : "1";
    const confirmed = await confirmStatusChange({
      title: "ประเภทสินเชื่อ",
      name: item?.LTNL_Name,
      nextStatus,
    });

    if (!confirmed) return;

    setUpdatingLoanId(id);

    try {
      await apiClient.post("/api/insurances/customtype/loan/status", {
        id,
        status: nextStatus,
        LTNL_id: id,
        LTNL_Status: nextStatus,
      });

      setLoanTypes((prev) =>
        prev.map((row) =>
          row?.LTNL_id === id ? { ...row, LTNL_Status: nextStatus } : row
        )
      );

      Swal.fire({
        icon: "success",
        title: "อัปเดตสถานะสำเร็จ",
        text:
          nextStatus === "1"
            ? "เปิดแสดงผลประเภทสินเชื่อเรียบร้อยแล้ว"
            : "ปิดแสดงผลประเภทสินเชื่อเรียบร้อยแล้ว",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("อัปเดตสถานะประเภทสินเชื่อไม่สำเร็จ:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถอัปเดตสถานะประเภทสินเชื่อได้",
      });
    } finally {
      setUpdatingLoanId("");
    }
  };

  const startEditLoanType = (item) => {
    setEditingLoanId(item?.LTNL_id || "");
    setEditingLoanName(item?.LTNL_Name || "");
  };

  const cancelEditLoanType = () => {
    setEditingLoanId("");
    setEditingLoanName("");
  };

  const updateLoanTypeName = async (item) => {
    const id = item?.LTNL_id;
    const name = editingLoanName.trim();

    if (!name) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูล",
        text: "กรุณากรอกชื่อประเภทสินเชื่อ",
      });
      return;
    }

    setUpdatingLoanId(id);

    try {
      await apiClient.post("/api/insurances/customtype/loan/edit", {
        id,
        name,
        LTNL_id: id,
        LTNL_Name: name,
      });

      setLoanTypes((prev) =>
        prev.map((row) =>
          row?.LTNL_id === id ? { ...row, LTNL_Name: name } : row
        )
      );
      cancelEditLoanType();

      Swal.fire({
        icon: "success",
        title: "แก้ไขข้อมูลสำเร็จ",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("แก้ไขชื่อประเภทสินเชื่อไม่สำเร็จ:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถแก้ไขชื่อประเภทสินเชื่อได้",
      });
    } finally {
      setUpdatingLoanId("");
    }
  };

  const getCustomerTypes = async () => {
    setLoadingCustomer(true);

    try {
      const { data } = await apiClient.get(
        "/api/insurances/customtype/customer"
      );
      const result = getResponseList(data, [
        "customerTypes",
        "customerType",
        "sqlCustomerType",
        "result",
        "data",
      ]);

      setCustomerTypes(result);
    } catch (error) {
      console.error("โหลดข้อมูลประเภทลูกค้าไม่สำเร็จ:", error);
      setCustomerTypes([]);
    } finally {
      setLoadingCustomer(false);
    }
  };

  const addCustomerType = async (event) => {
    event.preventDefault();

    const name = newCustomerName.trim();
    if (!name) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูล",
        text: "กรุณากรอกชื่อประเภทลูกค้า",
      });
      return;
    }

    setSavingCustomer(true);

    try {
      await apiClient.post("/api/insurances/customtype/customer/add", {
        name,
        CMTN_Name: name,
        CMTN_Status: "1",
      });

      setNewCustomerName("");
      await getCustomerTypes();

      Swal.fire({
        icon: "success",
        title: "เพิ่มข้อมูลสำเร็จ",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("เพิ่มข้อมูลประเภทลูกค้าไม่สำเร็จ:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถเพิ่มข้อมูลประเภทลูกค้าได้",
      });
    } finally {
      setSavingCustomer(false);
    }
  };

  const updateCustomerTypeStatus = async (item) => {
    const id = item?.CMTN_id;
    const nextStatus = isActiveStatus(item?.CMTN_Status) ? "0" : "1";
    const confirmed = await confirmStatusChange({
      title: "ประเภทลูกค้า",
      name: item?.CMTN_Name,
      nextStatus,
    });

    if (!confirmed) return;

    setUpdatingCustomerId(id);

    try {
      await apiClient.post("/api/insurances/customtype/customer/status", {
        id,
        status: nextStatus,
        CMTN_id: id,
        CMTN_Status: nextStatus,
      });

      setCustomerTypes((prev) =>
        prev.map((row) =>
          row?.CMTN_id === id ? { ...row, CMTN_Status: nextStatus } : row
        )
      );

      Swal.fire({
        icon: "success",
        title: "อัปเดตสถานะสำเร็จ",
        text:
          nextStatus === "1"
            ? "เปิดแสดงผลประเภทลูกค้าเรียบร้อยแล้ว"
            : "ปิดแสดงผลประเภทลูกค้าเรียบร้อยแล้ว",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("อัปเดตสถานะประเภทลูกค้าไม่สำเร็จ:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถอัปเดตสถานะประเภทลูกค้าได้",
      });
    } finally {
      setUpdatingCustomerId("");
    }
  };

  const startEditCustomerType = (item) => {
    setEditingCustomerId(item?.CMTN_id || "");
    setEditingCustomerName(item?.CMTN_Name || "");
  };

  const cancelEditCustomerType = () => {
    setEditingCustomerId("");
    setEditingCustomerName("");
  };

  const updateCustomerTypeName = async (item) => {
    const id = item?.CMTN_id;
    const name = editingCustomerName.trim();

    if (!name) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูล",
        text: "กรุณากรอกชื่อประเภทลูกค้า",
      });
      return;
    }

    setUpdatingCustomerId(id);

    try {
      await apiClient.post("/api/insurances/customtype/customer/edit", {
        id,
        name,
        CMTN_id: id,
        CMTN_Name: name,
      });

      setCustomerTypes((prev) =>
        prev.map((row) =>
          row?.CMTN_id === id ? { ...row, CMTN_Name: name } : row
        )
      );
      cancelEditCustomerType();

      Swal.fire({
        icon: "success",
        title: "แก้ไขข้อมูลสำเร็จ",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("แก้ไขชื่อประเภทลูกค้าไม่สำเร็จ:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถแก้ไขชื่อประเภทลูกค้าได้",
      });
    } finally {
      setUpdatingCustomerId("");
    }
  };

  useEffect(() => {
    getLoanTypes();
    getCustomerTypes();
  }, []);

  return (
    <>
      <div style={pageStyles.page}>
        <section className="content-header">
          <div className="container-fluid">
            <div style={pageStyles.pageHeader}>
              <div className="row align-items-center">
                <div className="col-sm-12 col-lg-7">
                  <div style={pageStyles.titleWrap}>
                    <div style={pageStyles.iconBox}>
                      <MdAdminPanelSettings style={{ fontSize: "24px" }} />
                    </div>
                    <div>
                      <h1 style={pageStyles.pageTitle}>
                        จัดการประเภทสินเชื่อ & ประเภทลูกค้า
                      </h1>
                      <p style={pageStyles.pageSubtitle} >
                        เพิ่มข้อมูลและกำหนดสถานะการแสดงผลสำหรับแบบฟอร์ม NCB
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-12 col-lg-5 mt-3 mt-lg-0">
                  <ol
                    className="breadcrumb float-lg-right"
                    style={pageStyles.breadcrumb}
                  >
                  <li className="breadcrumb-item">
                    <a href={BASE_URL_Dashboardd}>
                      <i className="fas fa-home"></i> หน้าหลัก
                    </a>
                  </li>
                  <li className="breadcrumb-item">
                    หน้าการจัดการข้อมูลประเภทสินเชื่อ & ประเภทลูกค้า
                  </li>
                  {/* <li className="breadcrumb-item active">...</li> */}
                  {/* <li className="breadcrumb-item active">ข้อมูล..</li> */}
                  </ol>
                </div>
              </div>
            </div>
            <div className="row mb-2 fadeIn">
              <div className="col-sm-12 col-xl-6 mb-3">
                <TypeTable
                  title="ประเภทสินเชื่อ"
                  addPlaceholder="กรอกชื่อประเภทสินเชื่อ"
                  icon={FaMoneyCheckAlt}
                  iconStyle={{ backgroundColor: "#eef4ff", color: "#143b73" }}
                  idField="LTNL_id"
                  nameField="LTNL_Name"
                  dateField="LTNL_DatetimeAdd"
                  statusField="LTNL_Status"
                  items={loanTypes}
                  newName={newLoanName}
                  loading={loadingLoan}
                  saving={savingLoan}
                  editingId={editingLoanId}
                  editingName={editingLoanName}
                  updatingId={updatingLoanId}
                  onChangeNewName={setNewLoanName}
                  onStartEdit={startEditLoanType}
                  onChangeEditingName={setEditingLoanName}
                  onCancelEdit={cancelEditLoanType}
                  onSaveEdit={updateLoanTypeName}
                  onAdd={addLoanType}
                  onReload={getLoanTypes}
                  onToggleStatus={updateLoanTypeStatus}
                />
              </div>
              <div className="col-sm-12 col-xl-6 mb-3">
                <TypeTable
                  title="ประเภทลูกค้า"
                  addPlaceholder="กรอกชื่อประเภทลูกค้า"
                  icon={BsPeopleFill}
                  iconStyle={{ backgroundColor: "#ecfdf3", color: "#067647" }}
                  idField="CMTN_id"
                  nameField="CMTN_Name"
                  dateField="CMTN_DateTimeAdd"
                  statusField="CMTN_Status"
                  items={customerTypes}
                  newName={newCustomerName}
                  loading={loadingCustomer}
                  saving={savingCustomer}
                  editingId={editingCustomerId}
                  editingName={editingCustomerName}
                  updatingId={updatingCustomerId}
                  onChangeNewName={setNewCustomerName}
                  onStartEdit={startEditCustomerType}
                  onChangeEditingName={setEditingCustomerName}
                  onCancelEdit={cancelEditCustomerType}
                  onSaveEdit={updateCustomerTypeName}
                  onAdd={addCustomerType}
                  onReload={getCustomerTypes}
                  onToggleStatus={updateCustomerTypeStatus}
                />
              </div>
            </div>
          </div>
          {/* /.container-fluid */}
        </section>
      </div>
    </>
  );
};

export default Admin_ManagementCustomType;
