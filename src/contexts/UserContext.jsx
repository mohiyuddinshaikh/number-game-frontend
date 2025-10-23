import { useState } from "react";
import { UserContext } from "./userContextData";
import { useUser as useUserHook } from "./userContextData";

function UserProvider({ children }) {
  const [name, setName] = useState("");

  const value = { name, setName };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export default UserProvider;

export function useUser() {
  return useUserHook();
}
