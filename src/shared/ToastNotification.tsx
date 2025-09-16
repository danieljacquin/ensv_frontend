import { ToastContainer, toast, ToastOptions } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const notify = (message: string, options?: ToastOptions) => toast(message, options);

const ToastNotification: React.FC = () => (
  <ToastContainer />
);

export default ToastNotification;
