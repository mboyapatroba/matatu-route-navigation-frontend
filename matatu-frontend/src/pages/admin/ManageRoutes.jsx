import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { routeService } from "../../services/routeService";
import RoutesTable from "../../components/admin/RoutesTable";
import RouteForm from "../../components/admin/RouteForm";
import Modal from "../../components/common/Modal";
import CommonButton from "../../components/common/CommonButton";
import {
  showSuccess,
  showError,
  confirmDelete,
  confirmAction,
} from "../../utils/swal";

function ManageRoutes() {
  const { routes, stops, fetchRoutes, fetchStops, loadingRoutes } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchRoutes({ limit: 200 });
    fetchStops({ limit: 200 });
  }, []);

  const openCreate = () => {
    setEditingRoute(null);
    setModalOpen(true);
  };
  const openEdit = (route) => {
    setEditingRoute(route);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setEditingRoute(null);
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingRoute) {
        await routeService.update(editingRoute._id, data);
        showSuccess(
          "Route Updated",
          `Route ${data.routeNumber} has been updated.`,
        );
      } else {
        await routeService.create(data);
        showSuccess(
          "Route Created",
          `Route ${data.routeNumber} has been created.`,
        );
      }
      closeModal();
      fetchRoutes({ limit: 200 });
    } catch (err) {
      showError(
        "Error",
        err.response?.data?.message || "Something went wrong.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, routeNumber) => {
    const result = await confirmDelete(`Route ${routeNumber}`);
    if (!result.isConfirmed) return;
    try {
      await routeService.delete(id);
      showSuccess("Deleted", `Route ${routeNumber} removed.`);
      fetchRoutes({ limit: 200 });
    } catch (err) {
      showError(
        "Delete Failed",
        err.response?.data?.message || "Could not delete route.",
      );
    }
  };

  const handleToggle = async (id, currentStatus) => {
    const action = currentStatus ? "deactivate" : "activate";
    const result = await confirmAction(
      `${currentStatus ? "Deactivate" : "Activate"} Route?`,
      `This will ${action} the route for users.`,
      currentStatus ? "Deactivate" : "Activate",
    );
    if (!result.isConfirmed) return;
    try {
      await routeService.toggleStatus(id);
      showSuccess(
        "Status Updated",
        `Route has been ${currentStatus ? "deactivated" : "activated"}.`,
      );
      fetchRoutes({ limit: 200 });
    } catch (err) {
      showError(
        "Error",
        err.response?.data?.message || "Could not toggle route status.",
      );
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Routes</h1>
          <p className="text-sm text-white/40 mt-1">
            {routes.length} route{routes.length !== 1 ? "s" : ""} ·{" "}
            {routes.filter((r) => r.isActive).length} active
          </p>
        </div>
        <CommonButton text="+ New Route" onClick={openCreate} />
      </div>

      <RoutesTable
        routes={routes}
        onEdit={openEdit}
        onDelete={handleDelete}
        onToggle={handleToggle}
        loading={loadingRoutes}
      />

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={
          editingRoute
            ? `Edit Route ${editingRoute.routeNumber}`
            : "Create New Route"
        }
        size="lg"
      >
        <RouteForm
          onSubmit={handleSubmit}
          loading={submitting}
          initialData={editingRoute}
          stops={stops}
        />
      </Modal>
    </div>
  );
}

export default ManageRoutes;
