<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Champs facultatifs du formulaire de devis : fourchette de budget et délai souhaité. */
    public function up(): void
    {
        Schema::table('contacts', function (Blueprint $table) {
            $table->string('budget', 30)->nullable()->after('project_type');
            $table->string('deadline', 30)->nullable()->after('budget');
        });
    }

    public function down(): void
    {
        Schema::table('contacts', function (Blueprint $table) {
            $table->dropColumn(['budget', 'deadline']);
        });
    }
};
