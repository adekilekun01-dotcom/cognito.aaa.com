import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export default function CompanyIntakePage() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/company-portal" });
  }, [navigate]);
  return null;
}
