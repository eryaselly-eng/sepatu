import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function SizeGuidePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Shoe Size Guide</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find your perfect fit. Use the charts below to convert between sizing systems.
          </p>
        </div>

        <p className="mb-8 text-center text-muted-foreground">
          To find your size, measure your foot from heel to toe and use the chart to find the corresponding size. If you are between sizes, we recommend sizing up.
        </p>

        <h2 className="font-headline text-2xl font-bold mb-4">Men's/Unisex Sizing Chart</h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>EU Size</TableHead>
              <TableHead>US Size</TableHead>
              <TableHead>UK Size</TableHead>
              <TableHead>Foot Length (cm)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>38</TableCell>
              <TableCell>6</TableCell>
              <TableCell>5</TableCell>
              <TableCell>23.5</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>39</TableCell>
              <TableCell>6.5</TableCell>
              <TableCell>5.5</TableCell>
              <TableCell>24.5</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>40</TableCell>
              <TableCell>7</TableCell>
              <TableCell>6</TableCell>
              <TableCell>25</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>41</TableCell>
              <TableCell>8</TableCell>
              <TableCell>7</TableCell>
              <TableCell>26</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>42</TableCell>
              <TableCell>8.5</TableCell>
              <TableCell>7.5</TableCell>
              <TableCell>26.5</TableCell>
            </TableRow>
             <TableRow>
              <TableCell>43</TableCell>
              <TableCell>9.5</TableCell>
              <TableCell>8.5</TableCell>
              <TableCell>27.5</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>44</TableCell>
              <TableCell>10</TableCell>
              <TableCell>9</TableCell>
              <TableCell>28</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>45</TableCell>
              <TableCell>11</TableCell>
              <TableCell>10</TableCell>
              <TableCell>29</TableCell>
            </TableRow>
             <TableRow>
              <TableCell>46</TableCell>
              <TableCell>12</TableCell>
              <TableCell>11</TableCell>
              <TableCell>30</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
