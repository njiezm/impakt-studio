<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Double opt-in : l'inscription n'est active qu'après le clic sur le lien
     * de confirmation (confirmed_at renseigné).
     */
    public function up(): void
    {
        Schema::table('newsletter_subscribers', function (Blueprint $table) {
            $table->timestamp('confirmed_at')->nullable()->after('source');
        });

        // Les abonnés inscrits avant la mise en place du double opt-in restent actifs :
        // on reprend leur date d'inscription comme date de confirmation.
        DB::table('newsletter_subscribers')
            ->whereNull('confirmed_at')
            ->update(['confirmed_at' => DB::raw('created_at')]);
    }

    public function down(): void
    {
        Schema::table('newsletter_subscribers', function (Blueprint $table) {
            $table->dropColumn('confirmed_at');
        });
    }
};
