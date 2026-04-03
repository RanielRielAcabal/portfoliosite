from django.contrib import admin
from .models import Profile, Skill, Project, Education, ContactMessage


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('name', 'tagline', 'email')
    fieldsets = (
        ('Identity', {'fields': ('name', 'tagline', 'photo')}),
        ('About', {'fields': ('bio', 'career_interests')}),
        ('Contact & Social Links', {
            'fields': ('email', 'github', 'linkedin', 'twitter', 'behance', 'dribbble', 'facebook', 'instagram')
        }),
    )


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'proficiency', 'order')
    list_editable = ('proficiency', 'order')
    ordering = ('order',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'tools', 'order')
    list_editable = ('order',)
    ordering = ('order',)


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('school', 'degree', 'year_start', 'year_end', 'order')
    list_editable = ('order',)
    ordering = ('order',)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'submitted_at', 'read')
    list_filter = ('read',)
    readonly_fields = ('name', 'email', 'message', 'submitted_at')
    list_editable = ('read',)
    ordering = ('-submitted_at',)