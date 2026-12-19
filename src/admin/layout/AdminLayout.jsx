import React, { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import adminApi from "../../adminApi";

const AdminLayout = () => {
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [authError, setAuthError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let active = true;

    if (!sessionStorage.getItem("adminToken")) {
      navigate("/admin/login", { replace: true, state: { from: location } });
      return () => {
        active = false;
      };
    }

    adminApi.get("/admin/verify")
      .then(() => {
        if (active) setAuthorized(true);
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          sessionStorage.removeItem("adminToken");
          if (active) {
            navigate("/admin/login", { replace: true, state: { from: location } });
          }
        } else if (active) {
          setAuthError("Unable to verify admin access. Check the backend connection and try again.");
        }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [location, navigate]);

  if (checking) {
    return <div className="admin-auth-loading" role="status">Checking admin access...</div>;
  }
  if (authError) {
    return <div className="admin-auth-loading" role="alert">{authError}</div>;
  }
  if (!authorized) return null;

  return (
    <div className="d-flex">
      <Sidebar />
      <div style={{ marginLeft: "250px", width: "100%", padding: "20px" }}>
        <Outlet />
      </div>

    </div>
  );
};

export default AdminLayout;