export class UserUtil {
  // Get UserDetailID from localStorage or token
  static getUserDetailID(): number | null {
    const userData = localStorage.getItem("UserDetails");
    if (!userData) return null;

    try {
      const parsed = JSON.parse(userData);
      return parsed?.ID ?? null;
    } catch (e) {
      console.error("Invalid user data in localStorage", e);
      return null;
    }
  }
}
