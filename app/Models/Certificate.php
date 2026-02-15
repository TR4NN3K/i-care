<?php

namespace App\Models;

use App\CertificateType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Certificate extends Model
{
    protected $guarded = [];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public static function getNextRegistrationCertificateNumber(): int
    {
        $lastCertificate = self::where('certificate_type', CertificateType::BARANGAY_CLEARANCE->value)
            ->latest('id')
            ->first();

        if (!$lastCertificate || !$lastCertificate->registration_certificate_number) {
            return 1; // Start from 1 if no certificates exist
        }

        return (int) $lastCertificate->registration_certificate_number + 1;
    }
    public static function getNextBarangayClearanceFormNumber(): int
    {
        $lastCertificate = self::where('certificate_type', CertificateType::BARANGAY_CLEARANCE->value)
            ->latest('id')
            ->first();

        if (!$lastCertificate || !$lastCertificate->barangay_clearance_form_number) {
            return 1; // Start from 1 if no certificates exist
        }

        return (int) $lastCertificate->barangay_clearance_form_number + 1;
    }
}
