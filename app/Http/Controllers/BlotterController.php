<?php

namespace App\Http\Controllers;

use App\Models\Blotter;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BlotterController extends Controller
{
    public function index(Request $request): Response
    {
        $this->allowedOnlySuperAdminAndAdmin();
        $request->validate([
            'search' => 'nullable|string',
        ]);
        $blotters = Blotter::query()
            ->select('id', 'complainant_name', 'respondent_name', 'incident_description', 'date_reported', 'status')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('complainant_name', 'like', "%{$search}%")
                        ->orWhere('respondent_name', 'like', "%{$search}%")
                        ->orWhereFullText(['complainant_name', 'respondent_name'], $search);
                });
            })
            ->latest()
            ->paginate(10);

        return inertia('blotter/index', [
            'blotters' => Inertia::scroll($blotters),
            'filter' => [
                'search' => $request->search,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->allowedOnlySuperAdminAndAdmin();

        $validated = $request->validate([
            'complainant_name' => 'required|string',
            'respondent_name' => 'required|string',
            'incident_description' => 'required|string',
            'date_reported' => 'required|date',
            'status' => 'required|string|in:pending,settled',
        ]);
        Blotter::create($validated);

        return back()->with('success', 'Blotter created.');
    }

    public function updateStatus(Request $request, Blotter $blotter): RedirectResponse
    {
        $this->allowedOnlySuperAdminAndAdmin();
        $request->validate([
            'status' => 'required|in:pending,settled',
        ]);

        $blotter->update([
            'status' => $request->status,
        ]);

        return back()->with('success', 'Blotter status updated.');
    }
}
