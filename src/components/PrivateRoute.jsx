
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {


  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/signin"); // redirection sans retour possible
    }
  }, [isAuthenticated, router]);

  return children;
}
