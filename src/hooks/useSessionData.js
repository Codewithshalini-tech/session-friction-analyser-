import { useEffect, useState } from "react";
import { fetchSessions } from "../services/sessionApi";

export function useSessionData() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetchSessions().then(setSessions);
  }, []);

  return sessions;
}
