import { createApp } from "vue";
import AdminApp from "./AdminApp.vue";
import "./styles/admin.css";
import { startScreenWakeProtection } from "../shared/services/screenWakeService.js";
import { startTouchZoomLock } from "../shared/services/touchZoomLockService.js";
import { startAnimationPerformanceGuard } from "../shared/services/animationPerformanceService.js";
import { warmRouteOnIdle } from "../shared/services/routeWarmupService.js";
import { startOrientationLock } from "../shared/services/orientationLockService.js";

startTouchZoomLock();
startOrientationLock();
startScreenWakeProtection({ idleMs: 120000 });
startAnimationPerformanceGuard();
warmRouteOnIdle("/");
createApp(AdminApp).mount("#admin-app");
