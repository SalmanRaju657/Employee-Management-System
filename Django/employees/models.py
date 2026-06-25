from django.db import models
from django.contrib.auth.models import User


class Employee(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        null=True,
    )

    name = models.CharField(max_length=100)
    email = models.EmailField()
    department = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    salary = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )
    joining_date = models.DateField(auto_now_add=True)


    def __str__(self):
        return self.name