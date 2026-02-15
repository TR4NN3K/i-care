<?php

namespace App\Http\Controllers;

use App\CertificateType;
use App\Http\Resources\CertificateResource;
use App\Models\Certificate;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CertificateController extends Controller
{
    public function index(Request $request): Response
    {
        // Base query

        $request->validate([
            'search' => 'nullable|string',
        ]);
        $search = (string) $request->string('search');
        $certificatesQuery = Certificate::query()
            ->when($this->activeRoleIsUser(), function ($query) {
                $query->where('user_id', auth()->id());
            })
            ->with(['user:id,name'])
            ->when(!empty($search), function ($query) use ($search) {
                $query->whereHas('user', function ($query) use ($search) {
                    $query->where('name', 'like', '%' . $search . '%');
                });
            })
            ->select('id', 'user_id', 'certificate_type', 'issued_on', 'reason', 'status');

        // Counts (using clones to prevent modifying the original query)
        $total_certificates = (clone $certificatesQuery)->count();
        $approved_certificates = (clone $certificatesQuery)->where('status', 'approved')->count();
        $rejected_certificates = (clone $certificatesQuery)->where('status', 'rejected')->count();
        $pending_certificates = (clone $certificatesQuery)->where('status', 'pending')->count();

        // Paginate for table
        $certificates = $certificatesQuery->latest()->paginate(10);

        return inertia('certificate/index', [
            'certificates' => Inertia::scroll(CertificateResource::collection($certificates)),
            'total_certificates' => $total_certificates,
            'approved_certificates' => $approved_certificates,
            'rejected_certificates' => $rejected_certificates,
            'pending_certificates' => $pending_certificates,
            'certificate_types' => array_column(CertificateType::cases(), 'value'),
            'filter' => [
                'search' => $request->search,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->allowedOnlyUser();
        $request->validate([
            'certificate_type' => 'required|string|max:255',
        ]);

        $certificate_type = (string) $request->string('certificate_type');

        if ($certificate_type == CertificateType::BARANGAY_CLEARANCE->value) {
            Certificate::create([
                'user_id' => auth()->id(),
                'registration_certificate_number' => Certificate::getNextRegistrationCertificateNumber(),
                'barangay_clearance_form_number' => Certificate::getNextBarangayClearanceFormNumber(),
                'certificate_type' => $certificate_type,
                'status' => 'pending',
                'issued_on' => now(),
            ]);
        } else {
            Certificate::create([
                'user_id' => auth()->id(),
                'certificate_type' => $certificate_type,
                'status' => 'pending',
                'issued_on' => now(),
            ]);
        }

        return redirect()->back()->with('success', 'Certificate created.');
    }

    public function updateStatus(Request $request, Certificate $certificate): RedirectResponse
    {
        $this->allowedOnlySuperAdminAndAdmin();
        $request->validate([
            'status' => 'required|in:pending,approved,rejected',
        ]);

        $certificate->update([
            'status' => $request->string('status'),
            'reason' => null,
        ]);

        return redirect()->back()->with('success', 'Certificate status updated.');
    }

    public function reject(Request $request, Certificate $certificate): RedirectResponse
    {
        $this->allowedOnlySuperAdminAndAdmin();
        $request->validate(['reason' => 'required|string']);


        $update = $certificate->update([
            'reason' => (string) $request->string('reason'),
            'status' => 'rejected',
        ]);
        return redirect()->back()->with('success', 'Certificate rejected.');
    }
}
