import { useState } from 'react';
import { User, Service } from '../App';
import { Plus, Search, Edit2, Trash2, Eye, Star, Users, DollarSign, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { CreateServiceModal } from './CreateServiceModal';
import { ConfirmDialog } from './ConfirmDialog';
import { ServiceDetailsModal } from './ServiceDetailsModal';
import { useApp } from '../context/AppContext';

interface MyServicesProps {
  user: User;
}

export function MyServices({ user }: MyServicesProps) {
  const { services, deleteService: contextDeleteService } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [serviceToView, setServiceToView] = useState<Service | null>(null);

  // Get only the current user's services
  const myServices = services.filter(s => s.tutorId === user.id);

  const filteredServices = myServices.filter(service =>
    service.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteConfirm = () => {
    if (serviceToDelete) {
      contextDeleteService(serviceToDelete.id);
      toast.success('Service deleted successfully');
      setServiceToDelete(null);
    }
    setShowConfirmDialog(false);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setShowCreateModal(true);
  };

  const handleView = (service: Service) => {
    setServiceToView(service);
    setShowDetailsModal(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-900 text-4xl">My Services</h2>
          <p className="text-gray-600 text-lg">Manage your tutoring services and offerings</p>
        </div>
        <button
          onClick={() => {
            setEditingService(null);
            setShowCreateModal(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
        >
          <Plus className="w-6 h-6" />
          Create New Service
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input
            type="text"
            placeholder="Search services by name or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
          />
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-300 p-16 text-center">
          <div className="w-24 h-24 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Plus className="w-12 h-12 text-emerald-600" />
          </div>
          <h3 className="text-gray-900 mb-3 text-2xl">No services yet</h3>
          <p className="text-gray-600 mb-8 text-lg">Create your first tutoring service to start helping students</p>
          <button
            onClick={() => {
              setEditingService(null);
              setShowCreateModal(true);
            }}
            className="px-8 py-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
          >
            Create Your First Service
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 hover:shadow-2xl transition-all hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900">{service.serviceName}</h3>
                    <span className={`px-2 py-1 text-xs rounded ${
                      service.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : service.status === 'draft'
                        ? 'bg-gray-100 text-gray-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    {service.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>
                  
                  {/* Stats */}
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="w-4 h-4" />
                      <span>₱{service.rate.toLocaleString()}/hr</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration} min</span>
                    </div>
                    {service.averageRating && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{service.averageRating.toFixed(1)}</span>
                      </div>
                    )}
                    {service.totalBookings && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{service.totalBookings} bookings</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleView(service)}
                    className="p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleEdit(service)}
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit Service"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      setServiceToDelete(service);
                      setShowConfirmDialog(true);
                    }}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Service"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Availability */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-gray-600 text-sm">
                  <span className="">Availability:</span> {service.availability}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Service Modal */}
      {showCreateModal && (
        <CreateServiceModal
          user={user}
          service={editingService}
          onClose={() => {
            setShowCreateModal(false);
            setEditingService(null);
          }}
          onSave={(newService) => {
            if (editingService) {
              setEditingService(null);
              toast.success('Service updated successfully');
            } else {
              toast.success('Service created successfully');
            }
            setShowCreateModal(false);
          }}
        />
      )}

      {/* Confirm Delete Dialog */}
      {showConfirmDialog && serviceToDelete && (
        <ConfirmDialog
          title="Delete Service"
          message={`Are you sure you want to delete "${serviceToDelete.serviceName}"? This action cannot be undone.`}
          confirmLabel="Delete Service"
          cancelLabel="Cancel"
          onConfirm={handleDeleteConfirm}
          onCancel={() => {
            setShowConfirmDialog(false);
            setServiceToDelete(null);
          }}
          type="danger"
        />
      )}

      {/* Service Details Modal */}
      {showDetailsModal && serviceToView && (
        <ServiceDetailsModal
          service={serviceToView}
          onClose={() => {
            setShowDetailsModal(false);
            setServiceToView(null);
          }}
        />
      )}
    </div>
  );
}