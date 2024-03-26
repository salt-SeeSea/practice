find . -not -path '*/.*' | sed 's/[^/]*\//|   /g;s/| *\([^| ]\)/+--- \1/' > directory_structure.txt
