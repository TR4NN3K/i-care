<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CertificateResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->user->name,
            'certificate_type' => strtoupper(str_replace('_', ' ', $this->certificate_type)),
            'certificate_type_for_print' => $this->certificate_type,
            'issued_on' => Carbon::parse($this->issued_on)->format('M d, Y'),
            'status' => $this->status,
            'reason' => $this->reason,
        ];
    }
}
