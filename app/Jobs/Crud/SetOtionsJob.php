<?php

namespace App\Jobs\Crud;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class SetOtionsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $table;
    public $options;
    /**
     * Create a new job instance.
     */
    public function __construct($table,$options)
    {
        $this->table = $table;
        $this->options = $options;
    }


    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $content = $this->table->content ?? [];
        $mergedUnique = array_unique(array_merge($content, $this->options));

        $this->table->content = $mergedUnique;
        $this->table->save();
    }
}
