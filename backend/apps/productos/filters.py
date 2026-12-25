from functools import reduce
from operator import or_
from django.db.models import Q
from rest_framework.filters import SearchFilter


class SpanishProductSearchFilter(SearchFilter):
    def _variants(self, term):
        variants = {term}

        if len(term) > 4 and term.endswith("es"):
            variants.add(term[:-1])
            variants.add(term[:-2])
        elif len(term) > 3 and term.endswith("s"):
            variants.add(term[:-1])

        return variants

    def filter_queryset(self, request, queryset, view):
        search_fields = self.get_search_fields(view, request)
        search_terms = self.get_search_terms(request)

        if not search_fields or not search_terms:
            return queryset

        term_conditions = []

        for term in search_terms:
            variants = self._variants(term)
            variant_conditions = []

            for field in search_fields:
                lookup = self.construct_search(str(field), queryset)

                for variant in variants:
                    variant_conditions.append(Q(**{lookup: variant}))

            # para cada palabra: cualquier variante en nombre o referencia.
            term_conditions.append(reduce(or_, variant_conditions))

        # si el usuario escribió varias palabras, no tienen que coincidir todas.
        return queryset.filter(reduce(or_, term_conditions))
