from django.db import models


class Profile(models.Model):
    name = models.CharField(max_length=100)
    tagline = models.CharField(max_length=255)
    photo = models.ImageField(upload_to='profile/', blank=True, null=True)
    bio = models.TextField(help_text="Short personal background")
    career_interests = models.TextField(help_text="Career interests or goals")
    email = models.EmailField(blank=True)
    github = models.URLField(blank=True)
    linkedin = models.URLField(blank=True)
    twitter = models.URLField(blank=True)
    behance = models.URLField(blank=True)
    dribbble = models.URLField(blank=True)
    facebook = models.URLField(blank=True)
    instagram = models.URLField(blank=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Profile"
        verbose_name_plural = "Profile"


class Skill(models.Model):
    name = models.CharField(max_length=100)
    proficiency = models.PositiveIntegerField(
        default=80,
        help_text="Proficiency percentage (0–100)"
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name


class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    tools = models.CharField(max_length=255, help_text="Comma-separated tools/technologies")
    github_link = models.URLField(blank=True)
    live_link = models.URLField(blank=True)
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'title']

    def __str__(self):
        return self.title

    def tools_list(self):
        return [t.strip() for t in self.tools.split(',') if t.strip()]


class Education(models.Model):
    school = models.CharField(max_length=200)
    degree = models.CharField(max_length=200)
    year_start = models.CharField(max_length=10)
    year_end = models.CharField(max_length=10, blank=True, help_text="Leave blank if ongoing")
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', '-year_start']

    def __str__(self):
        return f"{self.degree} — {self.school}"

    def year_range(self):
        if self.year_end:
            return f"{self.year_start} – {self.year_end}"
        return f"{self.year_start} – Present"


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)
    read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-submitted_at']

    def __str__(self):
        return f"Message from {self.name} ({self.submitted_at.strftime('%Y-%m-%d')})"