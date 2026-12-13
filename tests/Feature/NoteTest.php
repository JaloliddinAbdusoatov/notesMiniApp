
<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->user = User::factory()->create();
});

// 1. Display notes
it('can display user notes', function () {
    $this->user->notes()->create([
        'title' => 'Laravel',
        'content' => 'Learning Laravel basics',
    ]);

    $this->actingAs($this->user)
        ->get(route('notes.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('notes/index')
            ->has('notes', 1)
            ->where('notes.0.title', 'Laravel')
        );
});

// 2. Create note
it('can create a note', function () {
    $this->actingAs($this->user)
        ->post(route('notes.store'), [
            'title' => 'First note',
            'content' => 'My first note content',
        ])
        ->assertRedirect(route('notes.index'));

    $this->assertDatabaseHas('notes', [
        'user_id' => $this->user->id,
        'title' => 'First note',
        'content' => 'My first note content',
    ]);
});

// 3. Update note
it('can update a note', function () {
    $note = $this->user->notes()->create([
        'title' => 'Old title',
        'content' => 'Old content',
    ]);

    $this->actingAs($this->user)
        ->put(route('notes.update', $note), [
            'title' => 'Updated title',
            'content' => 'Updated content',
        ])
        ->assertRedirect(route('notes.index'));

    $this->assertDatabaseHas('notes', [
        'id' => $note->id,
        'title' => 'Updated title',
        'content' => 'Updated content',
    ]);
});

// 4. Delete note
it('can delete a note', function () {
    $note = $this->user->notes()->create([
        'title' => 'Delete me',
        'content' => 'Temporary note',
    ]);

    $this->actingAs($this->user)
        ->delete(route('notes.destroy', $note))
        ->assertRedirect(route('notes.index'));

    $this->assertDatabaseMissing('notes', [
        'id' => $note->id,
    ]);
});

// 5. Validate required fields
it('requires title and content', function () {
    $this->actingAs($this->user)
        ->post(route('notes.store'), [
            'title' => '',
            'content' => '',
        ])
        ->assertSessionHasErrors(['title', 'content']);

    $this->assertDatabaseCount('notes', 0);
});

// 6. Authentication
it('redirects guests to login', function () {
    $this->get(route('notes.index'))
        ->assertRedirect(route('login'));
});

// 7. Read isolation
it('cannot view another user notes in the list', function () {
    $anotherUser = User::factory()->create();

    $anotherUser->notes()->create([
        'title' => 'Private note',
        'content' => 'Private content',
    ]);

    $this->actingAs($this->user)
        ->get(route('notes.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('notes/index')
            ->has('notes', 0)
        );
});

// 8. Update authorization
it('cannot update another user note', function () {
    $anotherUser = User::factory()->create();

    $note = $anotherUser->notes()->create([
        'title' => 'Private note',
        'content' => 'Private content',
    ]);

    $this->actingAs($this->user)
        ->put(route('notes.update', $note), [
            'title' => 'Unauthorized update',
            'content' => 'Unauthorized content',
        ])
        ->assertForbidden();

    $this->assertDatabaseHas('notes', [
        'id' => $note->id,
        'title' => 'Private note',
        'content' => 'Private content',
    ]);
});

// 9. Delete authorization
it('cannot delete another user note', function () {
    $anotherUser = User::factory()->create();

    $note = $anotherUser->notes()->create([
        'title' => 'Private note',
        'content' => 'Private content',
    ]);

    $this->actingAs($this->user)
        ->delete(route('notes.destroy', $note))
        ->assertForbidden();

    $this->assertDatabaseHas('notes', [
        'id' => $note->id,
    ]);
});
